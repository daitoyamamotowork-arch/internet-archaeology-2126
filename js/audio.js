/* ═══════════════════════════════════════════════════════════════
   audio.js — the room tone of a hole in the ground.
   Fully synthesised (no assets). Silent until the visitor says yes.
   ═══════════════════════════════════════════════════════════════ */
(function (IA) {
  'use strict';

  var ctx = null, master = null, drone = null, on = false, depthNode = null;

  function ensure() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    return ctx;
  }

  function noiseBuffer(sec) {
    var len = Math.floor(ctx.sampleRate * sec);
    var b = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = b.getChannelData(0);
    var last = 0;
    for (var i = 0; i < len; i++) {
      var w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;      // brown-ish
      d[i] = last * 3.2;
    }
    return b;
  }

  function startBed() {
    if (drone) return;
    // sub drone
    var o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = 42;
    var o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 63.5;
    var g1 = ctx.createGain(); g1.gain.value = .22;
    var g2 = ctx.createGain(); g2.gain.value = .06;

    // slow breathing of the low end
    var lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = .045;
    var lg = ctx.createGain(); lg.gain.value = .1;
    lfo.connect(lg); lg.connect(g1.gain);

    // air
    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer(6); src.loop = true;
    var bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 340; bp.Q.value = .55;
    var ng = ctx.createGain(); ng.gain.value = .05;

    depthNode = ctx.createBiquadFilter();
    depthNode.type = 'lowpass'; depthNode.frequency.value = 900; depthNode.Q.value = .3;

    o1.connect(g1); o2.connect(g2); src.connect(bp); bp.connect(ng);
    g1.connect(depthNode); g2.connect(depthNode); ng.connect(depthNode);
    depthNode.connect(master);

    o1.start(); o2.start(); lfo.start(); src.start();
    drone = { o1: o1, o2: o2, lfo: lfo, src: src };
  }

  var A = {
    get on() { return on; },

    toggle: function () {
      if (!ensure()) return false;
      on = !on;
      if (on) {
        if (ctx.state === 'suspended') ctx.resume();
        startBed();
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.linearRampToValueAtTime(.34, ctx.currentTime + 1.6);
      } else {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.linearRampToValueAtTime(0, ctx.currentTime + .5);
      }
      IA.S.soundOn = on;
      return on;
    },

    /* depth 0..1 — deeper = more muffled, lower */
    depth: function (k) {
      if (!ctx || !depthNode) return;
      var f = 1500 - k * 1150;
      depthNode.frequency.setTargetAtTime(Math.max(180, f), ctx.currentTime, .8);
      if (drone) drone.o1.frequency.setTargetAtTime(46 - k * 14, ctx.currentTime, 1.2);
    },

    /* short, dry events */
    tick: function (f, dur, type, vol) {
      if (!on || !ctx) return;
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'square';
      o.frequency.value = f || 880;
      g.gain.value = 0;
      g.gain.setValueAtTime(0, ctx.currentTime);
      g.gain.linearRampToValueAtTime((vol == null ? .06 : vol), ctx.currentTime + .004);
      g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + (dur || .06));
      o.connect(g); g.connect(master);
      o.start(); o.stop(ctx.currentTime + (dur || .06) + .02);
    },

    key: function () { A.tick(1400 + Math.random() * 700, .022, 'square', .022); },
    open: function () { A.tick(190, .5, 'sawtooth', .07); A.tick(96, .9, 'sine', .1); },
    close: function () { A.tick(140, .35, 'sine', .07); },
    deny: function () { A.tick(88, .3, 'sawtooth', .1); A.tick(84, .34, 'square', .05); },
    accept: function () { A.tick(523, .1, 'sine', .05); setTimeout(function(){A.tick(784,.2,'sine',.045);}, 110); },

    hit: function () {
      if (!on || !ctx) return;
      var src = ctx.createBufferSource();
      src.buffer = noiseBuffer(.4);
      var g = ctx.createGain();
      g.gain.setValueAtTime(.22, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + .38);
      var hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 500;
      src.connect(hp); hp.connect(g); g.connect(master); src.start(); src.stop(ctx.currentTime + .4);
    }
  };

  IA.audio = A;
})(window.IA);
