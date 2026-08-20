/* ═══════════════════════════════════════════════════════════════
   main.js — cold start, the plate, and the doors between rooms.
   ═══════════════════════════════════════════════════════════════ */
(function (IA) {
  'use strict';

  var chamberEl, exitBtn, current = null, closeTimer = null;

  /* ── screen hit ─────────────────────────────────────────────── */
  IA.flash = function () {
    var f = document.getElementById('flash');
    f.classList.remove('hit');
    void f.offsetWidth;
    f.classList.add('hit');
  };

  /* ── cold start ─────────────────────────────────────────────── */
  function boot() {
    var log = document.getElementById('boot-log');
    var gate = document.getElementById('boot-gate');
    var i = 0;

    function pad(s, n) { while (s.length < n) s += ' '; return s; }

    function line() {
      if (i >= IA.BOOT.length) {
        setTimeout(function () {
          var l = document.createElement('span');
          l.className = 'ln pale';
          l.textContent = '\n8 checks complete. 1 stratum unmounted. Proceeding regardless — this is normal and has been normal since 2119.';
          log.appendChild(l);
          gate.hidden = false;
          IA.audio.tick(440, .1, 'sine', .04);
        }, 420);
        return;
      }
      var b = IA.BOOT[i++];
      var l = document.createElement('span');
      l.className = 'ln';
      l.innerHTML = pad(b[0], 22).replace(/ /g, '<span class="dots">·</span>') +
        ' <span class="' + b[2] + '">' + b[1] + '</span>';
      log.appendChild(l);
      IA.audio.tick(1200 + Math.random() * 400, .012, 'square', .012);
      setTimeout(line, 90 + Math.random() * 210);
    }
    setTimeout(line, 520);
  }

  /* ── the contact plate ──────────────────────────────────────── */
  function plate() {
    var btn = document.getElementById('plate');
    var fill = btn.querySelector('.plate-fill');
    var label = btn.querySelector('.plate-label');
    var hint = document.getElementById('gate-hint');
    var start = 0, raf = null, done = false, full = false;
    var NEED = 2400, LONG = 8000;

    function frame() {
      var e = Date.now() - start;
      var k = Math.min(1, e / NEED);
      fill.style.strokeDashoffset = String(327 * (1 - k));
      if (k >= 1 && !full) {
        full = true;
        label.textContent = 'RELEASE';
        hint.textContent = 'contact confirmed — release when ready';
        IA.audio.tick(523, .12, 'sine', .05);
      }
      if (full && e > LONG && label.textContent !== 'STILL HERE') {
        label.textContent = 'STILL HERE';
        IA.emit('longhold');
      }
      raf = requestAnimationFrame(frame);
    }

    function down(e) {
      if (done) return;
      e.preventDefault();
      start = Date.now(); full = false;
      btn.classList.add('holding');
      label.textContent = 'HOLD';
      hint.classList.remove('reject');
      hint.textContent = 'reading capacitance…';
      frame();
    }

    function up() {
      if (done || !start) return;
      var e = Date.now() - start;
      cancelAnimationFrame(raf);
      btn.classList.remove('holding');
      start = 0;
      if (e < NEED) {
        fill.style.strokeDashoffset = '327';
        label.textContent = 'HOLD';
        hint.classList.add('reject');
        hint.textContent = 'released at ' + (e / 1000).toFixed(2) + 's — that is a machine\'s grip. hold it.';
        IA.audio.deny();
        return;
      }
      done = true;
      IA.S.holdMs = e;
      enter();
    }

    btn.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    btn.addEventListener('keydown', function (ev) {
      if ((ev.key === 'Enter' || ev.key === ' ') && !start && !done) { ev.preventDefault(); down(ev); }
    });
    btn.addEventListener('keyup', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') up();
    });
  }

  function enter() {
    var b = document.getElementById('boot');
    IA.audio.open();
    IA.field.burst();
    b.classList.add('dismissing');
    document.body.classList.remove('pre-boot');
    document.getElementById('hud').hidden = false;
    document.getElementById('shaft').hidden = false;
    setTimeout(function () { b.remove(); }, 1200);
    setTimeout(function () { IA.shaft.remeasure(); }, 400);
    IA.emit('entered');
  }

  /* ── chambers ───────────────────────────────────────────────── */
  IA.open = function (id) {
    var def = (IA.chambers || {})[id];
    if (!def) return;
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; chamberEl.classList.remove('closing'); }
    current = id;
    IA.S.visited[id] = (IA.S.visited[id] || 0) + 1;
    IA.shaft.markVisited(id);
    IA.audio.open();
    IA.field.dim(.8);

    chamberEl.className = def.cls;
    chamberEl.hidden = false;
    chamberEl.scrollTop = 0;
    chamberEl.innerHTML = '';
    def.build(chamberEl);
    chamberEl.classList.add('opening');
    setTimeout(function () { chamberEl.classList.remove('opening'); }, 950);
    document.body.classList.add('chamber-open');
    exitBtn.hidden = false;
    IA.emit('chamberOpen', id);

    // three of the four deep strata entered — the surface starts asking
    var deep = ['blog2097', 'sns2061', 'se2048', 'ai2026'].filter(function (k) { return IA.S.visited[k]; });
    if (deep.length >= 3) setTimeout(IA.shaft.recall, 900);
  };

  IA.close = function () {
    if (chamberEl.hidden) return;
    var def = (IA.chambers || {})[current];
    if (def && def.leave) def.leave();
    IA.audio.close();
    chamberEl.classList.add('closing');
    exitBtn.hidden = true;
    closeTimer = setTimeout(function () {
      closeTimer = null;
      chamberEl.classList.remove('closing');
      chamberEl.hidden = true;
      chamberEl.innerHTML = '';
      document.body.classList.remove('chamber-open');
      IA.field.dim(0);
      current = null;
    }, 500);
  };

  /* ── sound ──────────────────────────────────────────────────── */
  function sound() {
    var b = document.getElementById('snd');
    b.addEventListener('click', function () {
      var on = IA.audio.toggle();
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? 'SOUND · ON' : 'SOUND · OFF';
      if (on) IA.audio.tick(392, .18, 'sine', .05);
    });
  }

  /* ── go ─────────────────────────────────────────────────────── */
  function init() {
    chamberEl = document.getElementById('chamber');
    exitBtn = document.getElementById('exit-chamber');
    exitBtn.addEventListener('click', IA.close);

    document.getElementById('rd-session').textContent = 'SESSION ' + IA.S.session;
    if (IA.motionOff()) document.body.classList.add('calm');

    IA.field.init();
    IA.shaft.build();
    IA.deep.init();
    IA.secrets.init();
    sound();
    boot();
    plate();

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') IA.close();
    });

    // pointer parallax also feeds the field while a chamber is open
    window.addEventListener('pointermove', function (e) {
      IA.S.hovers++;
      if (!chamberEl.hidden) {
        IA.field.pointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
      }
    }, { passive: true });

    document.addEventListener('click', function () { IA.S.clicks++; }, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window.IA);
