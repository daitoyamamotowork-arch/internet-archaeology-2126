/* ═══════════════════════════════════════════════════════════════
   field.js — you are inside the borehole looking down it.
   A rectangular shaft receding to a vanishing point, casing rings
   passing you as you descend, particulate rising past the light.
   ═══════════════════════════════════════════════════════════════ */
(function (IA) {
  'use strict';

  var cvs, ctx, W = 0, H = 0, dpr = 1;
  var rings = 26;          // casing rings in the tunnel
  var travel = 0;          // advances with scroll
  var drift = 0.00022;     // slow constant fall
  var vel = 0;
  var mx = 0, my = 0, tmx = 0, tmy = 0;
  var motes = [];
  var depthK = 0;
  var dim = 0, dimTarget = 0;
  var glitch = 0;
  var running = true;
  var calm = false;
  var last = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    W = cvs.clientWidth; H = cvs.clientHeight;
    cvs.width = Math.floor(W * dpr); cvs.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedMotes();
  }

  function seedMotes() {
    var n = calm ? 40 : Math.round(Math.min(150, (W * H) / 11000));
    motes = [];
    for (var i = 0; i < n; i++) {
      motes.push({
        x: Math.random(), y: Math.random(),
        z: .08 + Math.random() * .92,
        s: Math.random() * 1.5 + .25,
        v: .00006 + Math.random() * .00035,
        w: Math.random() * 6.28
      });
    }
  }

  function draw(now) {
    if (!running) return;
    var dt = Math.min(50, now - (last || now)); last = now;
    requestAnimationFrame(draw);

    // ease pointer
    mx += (tmx - mx) * .045;
    my += (tmy - my) * .045;
    dim += (dimTarget - dim) * .07;

    travel += drift * dt + vel;
    vel *= 0.90;
    glitch *= 0.93;

    ctx.clearRect(0, 0, W, H);

    var cx = W * .5 + mx * (W * .055);
    var cy = H * .46 + my * (H * .05);
    var alphaBase = (1 - dim * .82);

    // ── the shaft ────────────────────────────────────────────
    var baseW = Math.max(W, H) * 0.92;
    var baseH = baseW * 0.66;
    var prev = null;
    var warm = 8 + depthK * 26;

    for (var i = 0; i < rings; i++) {
      var d = ((i - (travel * rings) % rings) + rings) % rings + 0.55;
      var sc = 1 / (d * d * 0.055 + 0.32);
      var hw = baseW * sc * .5, hh = baseH * sc * .5;
      if (hw < 3) { prev = null; continue; }
      var fade = Math.max(0, 1 - d / rings);
      var op = Math.pow(fade, 1.7) * .5 * alphaBase;
      if (op < .004) { prev = null; continue; }

      var jx = glitch > .02 ? (Math.random() - .5) * glitch * 26 : 0;
      var x0 = cx - hw + jx, x1 = cx + hw + jx, y0 = cy - hh, y1 = cy + hh;

      ctx.strokeStyle = 'rgba(' + (200 - warm) + ',' + (194 - warm * .4) + ',' + (176 - warm * .1) + ',' + op.toFixed(4) + ')';
      ctx.lineWidth = Math.max(.5, 1.1 * Math.min(1, sc * 1.4));
      ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.stroke();

      // corner rails
      if (prev) {
        ctx.globalAlpha = .55;
        ctx.beginPath();
        ctx.moveTo(prev.x0, prev.y0); ctx.lineTo(x0, y0);
        ctx.moveTo(prev.x1, prev.y0); ctx.lineTo(x1, y0);
        ctx.moveTo(prev.x1, prev.y1); ctx.lineTo(x1, y1);
        ctx.moveTo(prev.x0, prev.y1); ctx.lineTo(x0, y1);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // a depth tick every 4th casing ring
      if (i % 4 === 0 && hw > 40) {
        ctx.fillStyle = 'rgba(196,82,42,' + (op * 1.5).toFixed(4) + ')';
        ctx.fillRect(x0 - 1, cy - 1, 7, 1.4);
        ctx.fillRect(x1 - 6, cy - 1, 7, 1.4);
      }
      prev = { x0: x0, x1: x1, y0: y0, y1: y1 };
    }

    // ── particulate ─────────────────────────────────────────
    for (var m = 0; m < motes.length; m++) {
      var p = motes[m];
      p.y -= p.v * dt * (1 + depthK * 1.6);
      p.w += .002 * dt;
      if (p.y < -.05) { p.y = 1.05; p.x = Math.random(); }
      var px = (p.x - .5) * W * (1 + (1 - p.z) * .35) + cx * .0 + W * .5 + mx * 26 * p.z;
      var py = p.y * H + my * 18 * p.z;
      var a = (0.10 + p.z * .34) * alphaBase;
      var sz = p.s * (0.5 + p.z);
      ctx.fillStyle = 'rgba(231,225,210,' + a.toFixed(3) + ')';
      ctx.fillRect(px + Math.sin(p.w) * 5 * p.z, py, sz, sz);
    }

    // ── the light at the bottom ─────────────────────────────
    var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(60, 220 - depthK * 120));
    var core = (0.11 + Math.sin(now / 2400) * .015) * alphaBase * (1 - depthK * .5);
    g.addColorStop(0, 'rgba(240,215,164,' + core.toFixed(3) + ')');
    g.addColorStop(1, 'rgba(240,215,164,0)');
    ctx.fillStyle = g;
    ctx.fillRect(cx - 260, cy - 260, 520, 520);
  }

  var F = {
    init: function () {
      cvs = document.getElementById('field');
      ctx = cvs.getContext('2d', { alpha: true });
      calm = IA.motionOff();
      if (calm) { rings = 18; drift = 0.00008; }
      resize();
      window.addEventListener('resize', resize, { passive: true });
      requestAnimationFrame(function (t) { last = t; draw(t); });
    },
    pointer: function (nx, ny) { tmx = nx; tmy = ny; },
    scrollBy: function (px) { vel += px * 0.0000085; },
    setDepth: function (k) { depthK = k; if (IA.audio) IA.audio.depth(k); },
    dim: function (k) { dimTarget = k; },
    shake: function (amt) { glitch = Math.min(1, glitch + (amt || .5)); },
    burst: function () { vel += .06; glitch = .8; }
  };

  IA.field = F;
})(window.IA);
