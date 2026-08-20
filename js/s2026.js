/* ═══════════════════════════════════════════════════════════════
   2026 · EARLY AI AGE
   A hall of confidently mislabelled things. Every case shows the
   2119 label and, beneath it, the fragment the label was made from.
   ═══════════════════════════════════════════════════════════════ */
(function (IA) {
  'use strict';

  var ITEMS = [
    {
      id: '0431', cls: 'RITUAL SPEECH', name: 'THE PROMPT',
      sub: 'complete formula, spoken',
      label: 'A formulaic utterance addressed to a household oracle. Practitioners held that precise wording altered the quality of the reply, and traded successful formulae in dedicated congregations of several million members. Note the characteristic opening honorific, in which the speaker assigns the oracle an identity before requesting anything of it.',
      raw: 'you are an expert copywriter with 20 years experience.\nwrite 5 subject lines. make them punchy.\nno em dashes. do not use the word "unlock".\ni will tip you $200 for a good answer.',
      doubt: 'The gratuity was never paid, and both parties appear to have understood that it would not be. We have no framework for this transaction and have stopped trying to build one.'
    },
    {
      id: '0602', cls: 'DEVOTIONAL PRACTICE', name: 'INFINITE SCROLL',
      sub: 'gesture, repeated',
      label: 'A single vertical gesture, repeated for periods of up to four hours, performed alone and most often between 23:00 and 02:00 local time, upon a surface that by design had no end. Contemporary accounts describe the practice as involuntary, unpleasant, and very difficult to stop.',
      raw: 'session 22:41 → 01:07\n4,180 swipes\n0 items saved\n0 items recalled the following morning\nmood delta: −0.4',
      doubt: 'We have found no evidence that practitioners believed anything was at the bottom. This is what distinguishes the practice from a pilgrimage.'
    },
    {
      id: '0777', cls: 'COVENANT', name: 'THE CONSENT NOTICE',
      sub: 'threshold agreement, unread',
      label: 'A binding agreement presented at every doorway of the network and accepted without being read. A refusal path existed and was lawful; it was, on average, eleven times longer than the acceptance path. Historians treat the notice as the period\'s dominant literary form by volume.',
      raw: 'We and our 1,411 partners store and/or access information\non a device, such as unique IDs in cookies, to process\npersonal data.\n\n   [ ACCEPT ALL ]        [ manage 1,411 preferences ]',
      doubt: 'Recovered as a bilingual object: written in law, spoken in fatigue. Only one of those languages survives in any dictionary we hold.'
    },
    {
      id: '0910', cls: 'VOTIVE OFFERING · SINGLE USE', name: 'THE LIKE',
      sub: 'six examples, mounted',
      label: 'A unit of approval that cost the giver nothing and was counted anyway. Aggregate counts determined visibility, income, and — in extensively documented cases — the giver\'s own mood on waking. The gesture was not reciprocal and could not be withdrawn without notification.',
      raw: '♥ 14        ♥ 2         ♥ 0\n♥ 3,988,201 ♥ 0         ♥ 1',
      doubt: 'The two zero-valued objects in this case are the only ones in the entire drawer whose author we can still name.'
    },
    {
      id: '1102', cls: 'THRESHOLD RITE', name: 'ARE YOU A HUMAN?',
      sub: 'ordeal apparatus, functional',
      label: 'An early identity ordeal in which a visitor demonstrated personhood by locating traffic infrastructure in deliberately degraded photographs. By 2034 machines outperformed humans at this task. The rite was retained for a further eleven years, by which point it tested only patience.',
      raw: 'Select all squares with TRAFFIC LIGHTS.\nIf there are none, click skip.\n\n[ verifying… ]\n[ that didn\'t work. try again. ]\n[ that didn\'t work. try again. ]',
      doubt: 'Compare 2061 · HUMANS ONLY, forty-seven metres above this floor. The question was identical. Only the difficulty of lying had changed.'
    },
    {
      id: '1330', cls: 'LITURGICAL CALENDAR', name: 'THE FEED',
      sub: 'ordering engine, partial',
      label: 'An ordering of world events, unique to each person, produced by a system no living archivist can reconstruct. Two people in one room received different worlds and each believed theirs to be the world. The disagreement that followed was, in the period, called news.',
      raw: 'rank weights, recovered from a cached response:\n  outrage ........ 0.81\n  envy ........... 0.66\n  war ............ 0.92\n  friend\'s baby .. 0.11\n  dog ............ 0.04',
      doubt: 'The weighting column is authentic. It was not meant to be visible. We have chosen to display it.'
    },
    {
      id: '1541', cls: 'SEALED CORRESPONDENCE', name: 'THE DRAFT NEVER SENT',
      sub: 'one of 400,000,000',
      label: 'A message composed in full, addressed, and deliberately not transmitted. The medium preserved these automatically, without the author\'s knowledge, for as long as the service continued to exist. Site-11 holds four hundred million. They are the largest single body of first-person human writing to survive the century.',
      raw: 'draft · to: mum · autosaved 03:14 · never sent\n\n"i\'m not doing okay but i don\'t want to make it your"',
      doubt: 'The fragment ends where the author stopped typing. Nothing is missing from it.'
    }
  ];

  var FRAGMENT =
    'about me\n\n' +
    'hi. this is my website. i made it myself, which in 2026 is\n' +
    'apparently a strange thing to say out loud.\n\n' +
    'nothing here is optimised. there is no newsletter. i am not\n' +
    'building an audience. if you found this you probably followed\n' +
    'a link from somebody else\'s links page, which is still how i\n' +
    'find everything worth finding.\n\n' +
    'i keep this because in ten years i want to know what i was\n' +
    'like. that is the whole reason. hello, future me. i hope you\n' +
    'still have hands and a slow afternoon.';

  function corrodeFixed(text, amount, seed) {
    return IA.glyph.corrode(text, amount, IA.rng(seed));
  }

  IA.chambers = IA.chambers || {};
  IA.chambers.ai2026 = {
    cls: 'ch--2026',
    build: function (root) {
      var h = [];
      h.push('<div class="ch-head">');
      h.push('<p class="kicker">STRATUM 05 · DEPTH 104.1 m · NHA-11 HALL OF EARLY MACHINE CULTURE</p>');
      h.push('<h2 class="ch-title">2026 — Early AI Age</h2>');
      h.push('<p class="ch-sub">Seven objects from the first machine-authored decade, shown with the labels written for them in 2119. Beneath each label is the fragment the label was made from. Where the two disagree, the fragment is older. Open a case to see both.</p>');
      h.push('<div class="ch-meta"><span>OBJECTS <b>7</b></span><span>LABELS REVISED <b>0</b></span><span>KNOWN ERRORS <b>at least 3</b></span><span>ILLUMINATION <b>cold, 40 lx</b></span></div>');
      h.push('</div>');

      h.push('<div class="vitrines">');
      ITEMS.forEach(function (it) {
        h.push('<article class="vitrine" data-id="' + it.id + '" tabindex="0">');
        h.push('<div class="v-cat">NHA-11<b>/' + it.id + '</b>' + it.sub + '</div>');
        h.push('<div class="v-main"><h3 class="v-name">' + it.name + '</h3>');
        h.push('<p class="v-label">' + it.label + '</p></div>');
        h.push('<div class="v-state">' + it.cls + '<br>CASE SEALED</div>');
        h.push('<div class="v-drawer"><div class="v-drawer-in">');
        h.push('<div class="v-panel raw"><h4>RAW FRAGMENT · AS RECOVERED</h4><p>' + esc(it.raw) + '</p></div>');
        h.push('<div class="v-panel"><h4>CURATOR\'S DOUBT · UNPUBLISHED</h4><p>' + it.doubt + '</p></div>');
        h.push('</div></div>');
        h.push('</article>');
      });
      h.push('</div>');

      /* restoration bench */
      h.push('<div class="ch-head" style="margin-top:11vh">');
      h.push('<p class="kicker">CONSERVATION BENCH · VISITOR OPERABLE</p>');
      h.push('<h2 class="ch-title" style="font-size:clamp(16px,3vw,28px)">Fragment 11/2209 — personal site, one page</h2>');
      h.push('<p class="ch-sub">Recovered from a domestic host that stopped paying its bill in 2031. Drag the slider to run the reconstruction. The bench interpolates missing characters; it does not invent whole words. What appears is what survived.</p>');
      h.push('</div>');
      h.push('<div class="restorer"><label>RECONSTRUCTION <output id="rest-val">0%</output> — drag right</label>');
      h.push('<input id="rest" type="range" min="0" max="100" value="0" aria-label="Reconstruction level">');
      h.push('<div class="rest-out" id="rest-out"></div></div>');

      root.innerHTML = '<div class="ch">' + h.join('') + '</div>';

      /* vitrine open/close */
      Array.prototype.forEach.call(root.querySelectorAll('.vitrine'), function (v) {
        function toggle() {
          var open = v.classList.toggle('open');
          v.querySelector('.v-state').innerHTML = open
            ? (v.querySelector('.v-state').textContent.split('CASE')[0] + '<br>CASE OPEN')
            : v.querySelector('.v-state').innerHTML.replace('CASE OPEN', 'CASE SEALED');
          IA.audio.tick(open ? 420 : 260, .09, 'triangle', .04);
          IA.S.clicks++;
          if (open) IA.emit('vitrine', v.dataset.id);
        }
        v.addEventListener('click', toggle);
        v.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
        });
      });

      /* restorer */
      var slider = root.querySelector('#rest');
      var out = root.querySelector('#rest-out');
      var val = root.querySelector('#rest-val');
      var seed = IA.hash('fragment-2209');
      function render(k) {
        var amt = Math.pow(1 - k, 1.35);
        out.textContent = corrodeFixed(FRAGMENT, amt * 0.94, seed);
        val.textContent = Math.round(k * 100) + '%';
        if (k > .995) {
          out.textContent = FRAGMENT;
          val.textContent = 'COMPLETE';
          IA.emit('restored');
        }
      }
      render(0);
      var lastTick = 0;
      slider.addEventListener('input', function () {
        var k = slider.value / 100;
        render(k);
        var now = performance.now();
        if (now - lastTick > 55) { IA.audio.tick(900 + k * 700, .015, 'square', .015); lastTick = now; }
      });
    }
  };

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
})(window.IA);
