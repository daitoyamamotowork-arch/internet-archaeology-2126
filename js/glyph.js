/* ═══════════════════════════════════════════════════════════════
   glyph.js — text as a damaged material.
   decode()  : noise resolving into language
   corrode() : language resolving into noise
   ═══════════════════════════════════════════════════════════════ */
(function (IA) {
  'use strict';

  var NOISE = '▚▞░▒▓█╱╲┼┤├─│╳◼◻▪▫※¤§¬±°∎∷⌁⌇⍜⍙⎔⏦'.split('');
  var ASCII = '#%&$@*+=~^<>/\\|_-'.split('');

  function n(r) { return NOISE[Math.floor((r || Math.random)() * NOISE.length)]; }
  function a(r) { return ASCII[Math.floor((r || Math.random)() * ASCII.length)]; }

  IA.glyph = {
    noise: n,
    ascii: a,

    /* Replace a fraction of characters with junk. amount 0..1 */
    corrode: function (text, amount, rand) {
      var r = rand || Math.random, out = '';
      for (var i = 0; i < text.length; i++) {
        var c = text[i];
        if (c === ' ' || c === '\n') { out += c; continue; }
        out += (r() < amount) ? (r() < .6 ? n(r) : a(r)) : c;
      }
      return out;
    },

    /* Animate an element's text from noise to its final value. */
    decode: function (el, text, opts) {
      opts = opts || {};
      var speed = opts.speed || 26;
      var dur = opts.duration || 620;
      if (IA.motionOff()) { el.textContent = text; if (opts.done) opts.done(); return function () {}; }
      var start = performance.now(), raf;
      function frame(now) {
        var p = Math.min(1, (now - start) / dur);
        var lock = Math.floor(p * p * text.length);
        var out = text.slice(0, lock);
        for (var i = lock; i < text.length; i++) {
          out += (text[i] === ' ' || text[i] === '\n') ? text[i] : (Math.random() < .5 ? n() : a());
        }
        el.textContent = out;
        if (p < 1) raf = requestAnimationFrame(frame);
        else { el.textContent = text; if (opts.done) opts.done(); }
      }
      raf = requestAnimationFrame(frame);
      void speed;
      return function () { cancelAnimationFrame(raf); el.textContent = text; };
    },

    /* Type text out, character by character. Returns a canceller. */
    type: function (el, text, opts) {
      opts = opts || {};
      var cps = opts.cps || 45, i = 0, dead = false;
      el.textContent = '';
      if (opts.cursor) el.classList.add('typing');
      if (IA.motionOff()) {
        el.textContent = text; el.classList.remove('typing');
        if (opts.done) opts.done();
        return function () {};
      }
      function step() {
        if (dead) return;
        i += 1;
        el.textContent = text.slice(0, i);
        if (i < text.length) {
          var pause = text[i - 1];
          var extra = (pause === '.' || pause === '?' || pause === '\n') ? 220 : (pause === ',' ? 90 : 0);
          setTimeout(function () { requestAnimationFrame(step); }, (1000 / cps) + extra);
        } else {
          el.classList.remove('typing');
          if (opts.done) opts.done();
        }
      }
      setTimeout(step, opts.delay || 0);
      return function () { dead = true; el.textContent = text; el.classList.remove('typing'); };
    },

    /* Random-walk a string toward a target rot level, used by the restorer */
    blend: function (clean, rotted, k) {
      var out = '';
      for (var i = 0; i < clean.length; i++) {
        var t = (i / clean.length);
        out += (t < k) ? clean[i] : (rotted[i] || clean[i]);
      }
      return out;
    }
  };
})(window.IA);
