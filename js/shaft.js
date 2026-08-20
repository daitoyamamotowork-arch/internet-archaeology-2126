/* ═══════════════════════════════════════════════════════════════
   shaft.js — building and descending the borehole.
   ═══════════════════════════════════════════════════════════════ */
(function (IA) {
  'use strict';

  var TOTAL = 118.0;
  var anchors = [];        // {y, d}
  var bands = [];
  var lastY = 0, targetPx = 0, targetPy = 0;
  var idleT = null, whisperIdx = 0;

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function coreColumn(s) {
    var wrap = el('div', 'st-core');
    var r = IA.rng(IA.hash(s.id));
    var acc = s.accent;
    var y = 0;
    while (y < 100) {
      var h = 2 + r() * 13;
      var band = document.createElement('i');
      var a = (0.05 + r() * 0.5).toFixed(2);
      band.style.height = h + '%';
      band.style.background = r() < .12 ? 'rgba(196,82,42,' + a + ')'
        : (r() < .5 ? 'rgba(231,225,210,' + (a * .5).toFixed(2) + ')'
          : hexA(acc, a * .8));
      wrap.appendChild(band);
      y += h;
    }
    return wrap;
  }

  function hexA(hex, a) {
    var v = hex.replace('#', '');
    return 'rgba(' + parseInt(v.slice(0, 2), 16) + ',' + parseInt(v.slice(2, 4), 16) + ',' +
      parseInt(v.slice(4, 6), 16) + ',' + (+a).toFixed(2) + ')';
  }

  function buildStratum(s, i) {
    var sec = el('section', 'stratum');
    sec.dataset.align = s.align;
    sec.dataset.id = s.id;
    sec.style.setProperty('--accent', s.accent);

    var inner = el('div', 'st-inner');
    inner.appendChild(el('div', 'st-depth',
      '<span>' + s.cat + '</span><span>DEPTH <b>' + s.depth.toFixed(1) + ' m</b></span><span>' + s.state + '</span>'));

    var yr = el('div', 'st-year');
    yr.dataset.text = String(s.year);
    yr.textContent = String(s.year);
    inner.appendChild(yr);

    var nm = el('h2', 'st-name');
    nm.dataset.text = s.name;
    nm.textContent = s.name;
    inner.appendChild(nm);

    var body = el('div', 'st-body');
    body.appendChild(el('p', 'st-note', s.note));

    var cond = el('div', 'st-cond',
      '<span>SURVIVAL</span><span class="cond-bar"><i style="--w:' + Math.round(s.cond * 100) + '%"></i></span><span>' +
      Math.round(s.cond * 100) + '%</span>');
    body.appendChild(cond);

    body.appendChild(el('p', 'st-field', s.field));

    var btn = el('button', 'st-enter', '<i></i><span>' + s.enter + '</span>');
    btn.dataset.open = s.id;
    body.appendChild(btn);

    inner.appendChild(body);
    sec.appendChild(inner);
    sec.appendChild(coreColumn(s));

    bands.push({ el: sec, s: s, inner: inner, yr: yr, nm: nm, lit: false, i: i });
    return sec;
  }

  function buildScale() {
    var list = document.getElementById('scale-list');
    list.innerHTML = '';
    IA.STRATA.forEach(function (s) {
      var li = el('li');
      li.dataset.id = s.id;
      var b = el('button', null, s.year);
      b.addEventListener('click', function () {
        var t = document.querySelector('.stratum[data-id="' + s.id + '"]');
        if (!t) return;
        IA.audio.tick(660, .04, 'square', .03);
        window.scrollTo({ top: t.offsetTop + t.offsetHeight * .16, behavior: IA.motionOff() ? 'auto' : 'smooth' });
      });
      li.appendChild(b);
      list.appendChild(li);
    });
  }

  function measure() {
    anchors = [{ y: 0, d: 0 }];
    bands.forEach(function (b) {
      anchors.push({ y: b.el.offsetTop + b.el.offsetHeight * .5, d: b.s.depth });
    });
    anchors.push({ y: document.body.scrollHeight, d: TOTAL });
    anchors.sort(function (a, b) { return a.y - b.y; });
  }

  function depthAt(y) {
    if (anchors.length < 3) return 0;   // not measured yet — the shaft has no bottom to report
    for (var i = 1; i < anchors.length; i++) {
      if (y <= anchors[i].y) {
        var a = anchors[i - 1], b = anchors[i];
        var t = (y - a.y) / Math.max(1, b.y - a.y);
        return a.d + (b.d - a.d) * t;
      }
    }
    return TOTAL;
  }

  var rdDepth, rdStratum, scaleHead, scaleItems;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var vh = window.innerHeight;
    IA.field.scrollBy(y - lastY);
    IA.S.scrollMetres += Math.abs(y - lastY) / 480;
    lastY = y;

    var probe = y + vh * .5;
    var d = depthAt(probe);
    if (d > IA.S.deepest) IA.S.deepest = d;

    var ds = d.toFixed(1);
    while (ds.indexOf('.') < 3) ds = '0' + ds;
    rdDepth.textContent = ds;
    IA.field.setDepth(Math.min(1, d / TOTAL));

    // which stratum are we in
    var cur = null, best = 1e9;
    bands.forEach(function (b) {
      var c = b.el.offsetTop + b.el.offsetHeight * .5;
      var dist = Math.abs(c - probe);
      if (dist < best && dist < b.el.offsetHeight * .62) { best = dist; cur = b; }
      var visible = (b.el.offsetTop < y + vh * .8) && (b.el.offsetTop + b.el.offsetHeight > y + vh * .2);
      if (visible && !b.lit) {
        b.lit = true; b.el.classList.add('lit');
        IA.glyph.decode(b.nm, b.s.name, { duration: 700 });
        IA.audio.tick(320 + b.i * 40, .07, 'sine', .03);
      }
    });

    var label = cur ? (cur.s.year + ' · ' + cur.s.name) : (d < 4 ? 'SURFACE FILL' : d > 110 ? 'UNINDEXED SILT' : 'INTERBED');
    if (rdStratum.textContent !== label) {
      rdStratum.textContent = label;
      document.documentElement.style.setProperty('--accent', cur ? cur.s.accent : 'var(--bone)');
    }

    var prog = Math.min(1, probe / Math.max(1, document.body.scrollHeight));
    scaleHead.style.top = (prog * 100) + '%';
    scaleItems.forEach(function (li) {
      li.classList.toggle('near', cur ? li.dataset.id === cur.s.id : false);
    });

    resetIdle();
    IA.emit('scroll', d);
  }

  function onPointer(e) {
    var t = (e.touches ? e.touches[0] : e);
    if (!t) return;
    var nx = (t.clientX / window.innerWidth) * 2 - 1;
    var ny = (t.clientY / window.innerHeight) * 2 - 1;
    IA.field.pointer(nx, ny);
    targetPx = -nx * 16; targetPy = -ny * 10;
    resetIdle();
  }

  function parallax() {
    requestAnimationFrame(parallax);
    bands.forEach(function (b) {
      if (!b.lit) return;
      var cx = parseFloat(b.inner.style.getPropertyValue('--px') || 0);
      var cy = parseFloat(b.inner.style.getPropertyValue('--py') || 0);
      var depthFactor = 0.4 + (b.i % 3) * .3;
      b.inner.style.setProperty('--px', (cx + (targetPx * depthFactor - cx) * .06).toFixed(2) + 'px');
      b.inner.style.setProperty('--py', (cy + (targetPy * depthFactor - cy) * .06).toFixed(2) + 'px');
    });
  }

  /* ── idle whispers ─────────────────────────────────────────── */
  var whisperEl;
  function resetIdle() {
    if (idleT) clearTimeout(idleT);
    if (whisperEl) whisperEl.classList.remove('on');
    idleT = setTimeout(whisper, 34000 + Math.random() * 14000);
  }
  function whisper() {
    if (document.body.classList.contains('chamber-open')) { resetIdle(); return; }
    IA.S.idleEvents++;
    var msg = IA.WHISPERS[whisperIdx % IA.WHISPERS.length];
    whisperIdx++;
    whisperEl.textContent = msg;
    whisperEl.classList.add('on');
    IA.audio.tick(210, .3, 'sine', .02);
    setTimeout(function () { whisperEl.classList.remove('on'); }, 7000);
    idleT = setTimeout(whisper, 46000);
    IA.emit('idle', IA.S.idleEvents);
  }

  /* ── the surface calls you back ─────────────────────────────
     Once the visitor has been inside three of the four deep
     strata, the top of the shaft stops being scenery.        */
  var recalled = false;
  function recall() {
    if (recalled) return;
    recalled = true;

    var band = null;
    bands.forEach(function (b) { if (b.s.id === 'core2126') band = b; });
    if (!band) return;

    band.el.classList.add('recall');
    var li = document.querySelector('.scale-list li[data-id="core2126"]');
    if (li) li.classList.add('recall');

    var note = band.el.querySelector('.st-note');
    var field = band.el.querySelector('.st-field');
    var enter = band.el.querySelector('.st-enter span');

    if (note) note.textContent =
      'The core has been written to eleven times since you passed it on the way down. ' +
      'Three nodes that were not in the listing at 09:00 are in the listing now. ' +
      'Nothing else on this site is capable of changing while a visitor is inside it.';
    if (field) field.textContent =
      'SYSTEM — You are the only process holding this session open. The core would like you back at 4.2 metres. It has not been able to say why, and it has been given no field in which to try.';
    if (enter) { enter.textContent = 'RETURN TO THE CORE'; IA.glyph.decode(enter, 'RETURN TO THE CORE', { duration: 900 }); }

    var hud = document.querySelector('.hud-tl');
    if (hud && !document.getElementById('rd-recall')) {
      var r = document.createElement('div');
      r.className = 'hud-read sub recall-read';
      r.id = 'rd-recall';
      r.innerHTML = '<span class="hud-k">SURFACE</span><span class="hud-v sm">4.2 m · WAITING</span>';
      hud.appendChild(r);
    }

    IA.WHISPERS.unshift('the core is at four point two metres and it has changed');
    IA.audio.tick(140, .5, 'sine', .05);
    IA.field.shake(.2);
  }

  IA.shaft = {
    build: function () {
      var host = document.getElementById('strata');
      IA.STRATA.forEach(function (s, i) { host.appendChild(buildStratum(s, i)); });
      buildScale();

      rdDepth = document.getElementById('rd-depth');
      rdStratum = document.getElementById('rd-stratum');
      scaleHead = document.getElementById('scale-head');
      scaleItems = Array.prototype.slice.call(document.querySelectorAll('.scale-list li'));
      whisperEl = document.getElementById('whisper');

      host.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('[data-open]') : null;
        if (!b) return;
        IA.open(b.dataset.open);
      });

      setTimeout(measure, 60);
      window.addEventListener('resize', function () { setTimeout(measure, 120); }, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('pointermove', onPointer, { passive: true });
      window.addEventListener('touchmove', onPointer, { passive: true });
      parallax();
      onScroll();
      resetIdle();
    },
    markVisited: function (id) {
      var li = document.querySelector('.scale-list li[data-id="' + id + '"]');
      if (li) li.classList.add('visited');
    },
    remeasure: function () { measure(); onScroll(); },
    recall: recall,
    TOTAL: TOTAL
  };
})(window.IA);
