/* ═══════════════════════════════════════════════════════════════
   deep.js — below the cored section.
   Nothing prevents descent. Nothing is lit down there.
   ═══════════════════════════════════════════════════════════════ */
(function (IA) {
  'use strict';

  var over = 0, opened = false, cue = null, lastTs = 0;

  function atBottom() {
    return (window.innerHeight + window.scrollY) >= (document.body.scrollHeight - 4);
  }

  function showCue(k) {
    if (!cue) {
      cue = document.createElement('div');
      cue.style.cssText =
        'position:fixed;left:50%;bottom:6vh;transform:translateX(-50%);z-index:55;' +
        'font-size:9px;letter-spacing:.34em;color:var(--oxide);pointer-events:none;' +
        'text-align:center;line-height:2;transition:opacity .4s';
      document.body.appendChild(cue);
    }
    var bar = '';
    for (var i = 0; i < 24; i++) bar += (i / 24 < k) ? '▍' : '·';
    cue.innerHTML = 'KEEP GOING<br><span style="letter-spacing:0">' + bar + '</span>';
    cue.style.opacity = Math.min(1, .25 + k);
  }

  function hideCue() { if (cue) cue.style.opacity = '0'; }

  function push(amount) {
    if (opened || !atBottom()) { over = Math.max(0, over - 40); if (over < 40) hideCue(); return; }
    var now = performance.now();
    if (now - lastTs > 1400) over = 0;
    lastTs = now;
    over += amount;
    IA.field.scrollBy(amount * 2.2);
    showCue(Math.min(1, over / 1500));
    if (over > 1500) breach();
  }

  function breach() {
    opened = true;
    hideCue();
    IA.discover('stratum-06-entered', 'the unfunded stratum');
    IA.field.burst();
    IA.audio.hit();
    IA.flash();
    document.body.classList.add('disturbed');

    var sec = document.createElement('section');
    sec.className = 'stratum deep';
    sec.dataset.align = 'center';
    sec.style.setProperty('--accent', '#c4522a');
    sec.style.minHeight = '150svh';
    sec.innerHTML =
      '<div class="st-inner" style="max-width:760px">' +
      '<div class="st-depth" style="justify-content:center"><span>NHA-11/——</span><span>DEPTH <b>118.0 m +</b></span><span>UNLIT</span></div>' +
      '<div class="st-year" style="-webkit-text-stroke-color:#c4522a">06</div>' +
      '<h2 class="st-name" style="color:#c4522a">STRATUM SIX</h2>' +
      '<div class="st-body" style="align-items:center;max-width:60ch;text-align:left">' +
      '<p class="st-note">The survey was right. It is not sediment. It is racking — steel, upright, 2.4 metres apart, running further than the light from the shaft reaches. Somebody built shelving under a landfill and then declined, twice, to say who.</p>' +
      '<p class="st-note">Each rack holds accession records. They are not from the network. They are from here.</p>' +
      '<div id="racks" style="width:100%;font-size:10.5px;line-height:2.1;color:var(--ash);border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:18px 0;margin:8px 0"></div>' +
      '<p class="st-note">Four hundred and eleven thousand visitors have come down this shaft since the doors opened in 2122. Every one of them was recorded on the way down, classified at the bottom, and shelved.</p>' +
      '<p class="st-field" style="border-color:#c4522a;color:#c4522a;max-width:56ch">The collection has not acquired an external object since 2121. It has not stopped acquiring. This is what it has been acquiring instead.</p>' +
      '<p class="st-note" id="deep-last" style="color:var(--bone)"></p>' +
      '</div></div>';

    document.getElementById('strata').appendChild(sec);
    IA.shaft.remeasure();
    setTimeout(function () {
      sec.classList.add('lit');
      window.scrollTo({ top: sec.offsetTop, behavior: IA.motionOff() ? 'auto' : 'smooth' });
      fillRacks(sec.querySelector('#racks'));
    }, 260);
  }

  var CLASSES = ['PRIMARY SOURCE', 'INCOMPLETE SPECIMEN', 'DUPLICATE', 'MACHINE — DISCARD',
    'PRIMARY SOURCE', 'PARTIAL', 'MACHINE — DISCARD', 'REFUSED THE GATE',
    'LEFT AT 4.2 m', 'READ EVERYTHING', 'MACHINE — DISCARD'];

  function fillRacks(host) {
    var r = IA.rng(0xB1A5E), rows = [], n = 11;
    for (var i = 0; i < n; i++) {
      var id = '';
      for (var j = 0; j < 6; j++) id += '0123456789ABCDEF'[Math.floor(r() * 16)];
      var yr = 2122 + Math.floor(r() * 4);
      var cls = CLASSES[Math.floor(r() * CLASSES.length)];
      rows.push('NHA-11/' + id + '   ' + yr + '   ' + cls);
    }
    rows.push('NHA-11/' + IA.S.session.replace('VIS-', '') + '   2126   <span style="color:#f0d7a4">SHELF PREPARED · AWAITING CLOSE OF SESSION</span>');
    host.innerHTML = rows.map(function (x, i) {
      return '<div style="opacity:0;animation:lnIn 400ms var(--tick) forwards;animation-delay:' + (i * 130) + 'ms">' + x + '</div>';
    }).join('');

    setTimeout(function () {
      var last = document.getElementById('deep-last');
      if (last) IA.glyph.type(last,
        'There is no shelf beneath yours. The rack ends. Whatever the collection is doing down here, it expected to still be doing it after you, and it has not made a space.',
        { cps: 46 });
    }, rows.length * 130 + 700);
  }

  IA.deep = {
    init: function () {
      window.addEventListener('wheel', function (e) {
        if (e.deltaY > 0) push(e.deltaY);
      }, { passive: true });

      var ty = 0;
      window.addEventListener('touchstart', function (e) { ty = e.touches[0].clientY; }, { passive: true });
      window.addEventListener('touchmove', function (e) {
        var y = e.touches[0].clientY, d = ty - y; ty = y;
        if (d > 0) push(d * 3.4);
      }, { passive: true });

      window.addEventListener('keydown', function (e) {
        if ((e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'End') && atBottom()) push(220);
      });
    }
  };
})(window.IA);
