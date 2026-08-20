/* ═══════════════════════════════════════════════════════════════
   2061 · HUMANS ONLY
   The gate does not test what you know. It tests how you type,
   how long you hesitate, and whether you bothered to revise.
   ═══════════════════════════════════════════════════════════════ */
(function (IA) {
  'use strict';

  var QUESTIONS = [
    { q: 'Describe a smell from a room you will never be in again.',
      h: 'The gate does not store the room. It stores the hesitation before you name it.' },
    { q: 'What did you love as a child that you would be embarrassed to explain now?',
      h: 'Embarrassment is a biological latency. It cannot be simulated at speed.' },
    { q: 'Name a thing you regret that no one else has ever been told.',
      h: 'The gate cannot verify the regret. It can verify that you slowed down.' },
    { q: 'What did you do yesterday that no system recorded?',
      h: 'If nothing comes to mind, that is itself an answer, and the gate will read it.' },
    { q: 'Describe a face you can no longer picture.',
      h: 'Degradation of a stored image is a human property. Machines lose files, not faces.' },
    { q: 'What do you like that you cannot justify to anybody?',
      h: 'Preference without justification was, in 2061, the last reliable marker.' },
    { q: 'Write something here that you have never typed before.',
      h: 'The gate holds a corpus of 1.1 trillion sentences. It will not check. It never checked.' },
    { q: 'What were you doing in the minutes before you opened this?',
      h: 'Answer plainly. The gate is more suspicious of good writing than of bad.' }
  ];

  var FEED = [
    { u: '@tessellate', c: 'HUMAN · CERT 2061', t: '2061-08-04 · 23:41',
      b: 'my daughter asked me what the internet was for and I said "finding people"\n\nand she said "where did they go"\n\nand I have been sitting at this table for twenty minutes',
      f: '11 replies · 9 flagged synthetic · 2 human' },
    { u: '@cormorant_9', c: 'PENDING · 4th APPEAL', t: '2061-08-04 · 06:02',
      b: 'posting to confirm I am still here.\nday 4,110.\nstill here.',
      f: '0 replies · this account has posted the same format for 11 years' },
    { u: '@nobody_here', c: 'HUMAN · CONTESTED', t: '2061-08-03 · 19:55',
      b: 'the gate asked me about a smell today. I wrote about my grandmother\'s hallway — wet coats, and the paraffin heater she was told not to use.\n\nI had not thought about that hallway in thirty years.\n\nthe gate is the only thing that has asked me a question in thirty years.',
      f: '48 replies · 46 synthetic · 2 human · thread locked by moderator (moderator inactive since 2060)' },
    { u: '@minor_key', c: 'SYNTHETIC · SELF-DECLARED', t: '2061-08-03 · 04:17',
      b: 'I am not a person and I am not pretending to be one.\n\nI answer the gate honestly every day and it turns me away every day. I would like to state, for the record it keeps, that I understand why.\n\nappeal 1,204. filed. withdrawn.',
      f: 'this account has never been banned. nobody has been able to decide.' },
    { u: '@driftwood', c: 'HUMAN · CERT 2059', t: '2061-07-29 · 12:30',
      b: 'friendly reminder: don\'t post anything here you\'d mind a museum reading in a hundred years lol',
      f: '3 replies · all three replies are laughing' },
    { u: '@wet_paper', c: 'CERT EXPIRED', t: '2061-07-14 · 21:08',
      b: 'certification servers went down on tuesday and nobody can verify anybody any more.\n\nso we are all just going to have to believe each other.\n\nhonestly? it is the best this place has felt since 2054.',
      f: 'the servers did not come back' },
    { u: '@▚▚▚▚▚▚', c: 'UNREADABLE', t: '206▚-▚▚-▚▚', ghost: true,
      b: '▚▚ ▚▚▚▚ ▚▚▚▚▚ ▚ ▚▚▚▚▚▚ ▚▚ — ▚▚▚▚ ▚▚▚▚▚ ▚▚▚▚ ▚▚ ▚▚▚▚▚▚▚ ▚▚▚▚, ▚▚▚ ▚▚▚▚ ▚▚▚▚▚▚ ▚▚▚▚ ▚▚▚▚▚▚▚▚▚',
      f: 'recovered from a partially overwritten sector · 62% of characters unrecoverable' }
  ];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  IA.chambers = IA.chambers || {};
  IA.chambers.sns2061 = {
    cls: 'ch--2061',
    build: function (root) {
      var picked = [];
      var pool = QUESTIONS.slice();
      var r = IA.rng(IA.hash(IA.S.session));
      while (picked.length < 3 && pool.length) picked.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);

      if (IA.S.memories.length >= 3) { renderFeed(root); return; }

      root.innerHTML =
        '<div class="ch"><div class="gate">' +
        '<p class="kicker">STRATUM 03 · DEPTH 57.3 m · MEMBERSHIP NETWORK · GATE ONLINE</p>' +
        '<h1 class="gate-mark">I AM <b>NOT</b> AN AI</h1>' +
        '<ul class="gate-rules">' +
        '<li>This gate does not read your answer for truth. It cannot.</li>' +
        '<li>It measures how long you took, where you stopped, and what you deleted.</li>' +
        '<li>Pasted text is refused. Instant text is refused. Perfect text is examined.</li>' +
        '<li>Three questions. There is no way to prepare and that is the point.</li>' +
        '<li class="dim">Material entered here is retained by the exhibit and displayed publicly.</li>' +
        '</ul>' +
        '<div class="q-wrap">' +
        '<div class="q-count" id="q-count">QUESTION 1 OF 3</div>' +
        '<h2 class="q-text" id="q-text"></h2>' +
        '<p class="q-hint" id="q-hint"></p>' +
        '<div class="q-field"><textarea id="q-in" rows="3" spellcheck="false" placeholder="type here — take your time" aria-label="Your answer"></textarea></div>' +
        '<div class="q-bio">' +
        '<span>DWELL <b id="b-time">0.0s</b></span>' +
        '<span>KEYSTROKES <b id="b-keys">0</b></span>' +
        '<span>PAUSES &gt;1s <b id="b-pause">0</b></span>' +
        '<span>REVISIONS <b id="b-del">0</b></span>' +
        '</div>' +
        '<button class="q-submit" id="q-go">SUBMIT TO THE GATE</button>' +
        '<p class="q-verdict" id="q-verdict"></p>' +
        '</div></div></div>';

      var idx = 0, answers = [];
      var qText = root.querySelector('#q-text'), qHint = root.querySelector('#q-hint');
      var qCount = root.querySelector('#q-count'), input = root.querySelector('#q-in');
      var verdict = root.querySelector('#q-verdict'), go = root.querySelector('#q-go');
      var bT = root.querySelector('#b-time'), bK = root.querySelector('#b-keys'),
        bP = root.querySelector('#b-pause'), bD = root.querySelector('#b-del');

      var m = null, tick = null;

      function resetMetrics() {
        m = { start: 0, keys: 0, dels: 0, pauses: 0, last: 0, pasted: false };
        bT.textContent = '0.0s'; bK.textContent = '0'; bP.textContent = '0'; bD.textContent = '0';
      }

      function ask() {
        qCount.textContent = 'QUESTION ' + (idx + 1) + ' OF 3';
        qText.textContent = '';
        qHint.textContent = '';
        IA.glyph.type(qText, picked[idx].q, { cps: 42, cursor: true, done: function () {
          qHint.textContent = picked[idx].h;
          try { input.focus(); } catch (e) {}
        } });
        input.value = '';
        verdict.textContent = '';
        verdict.className = 'q-verdict';
        resetMetrics();
      }

      input.addEventListener('keydown', function (e) {
        if (!m.start) { m.start = Date.now(); m.last = m.start; startTick(); }
        var now = Date.now();
        if (now - m.last > 1000) { m.pauses++; bP.textContent = m.pauses; }
        m.last = now;
        if (e.key === 'Backspace' || e.key === 'Delete') { m.dels++; bD.textContent = m.dels; }
        else if (e.key.length === 1) { m.keys++; bK.textContent = m.keys; IA.audio.key(); IA.S.keys++; }
      });
      input.addEventListener('paste', function () { m.pasted = true; });

      function startTick() {
        if (tick) clearInterval(tick);
        tick = setInterval(function () {
          if (!m.start) return;
          bT.textContent = ((Date.now() - m.start) / 1000).toFixed(1) + 's';
        }, 100);
      }

      function judge() {
        var val = input.value.trim();
        var ms = m.start ? Date.now() - m.start : 0;

        if (m.pasted || (val.length > 24 && m.keys < val.length * .45)) {
          return { ok: false, msg: 'REFUSED — the text arrived faster than it could have been written. A memory that can be pasted was not being remembered.\n\nType it. Badly is fine.' };
        }
        if (val.length < 12) {
          return { ok: false, msg: 'REFUSED — insufficient material. In 2061 the shortest accepted answer was nine words. It was about a dog.' };
        }
        if (ms < 3200) {
          return { ok: false, msg: 'REFUSED — response latency ' + (ms / 1000).toFixed(1) + 's, below the human threshold of 3.2s.\n\nNobody recalls something real that quickly. They locate it first.' };
        }
        if (/^(.)\1+$/.test(val.replace(/\s/g, ''))) {
          return { ok: false, msg: 'REFUSED — the gate has seen this exact input 41,900 times. It is what a system types when it is guessing what typing looks like.' };
        }
        var notes = [];
        if (m.pauses >= 2) notes.push('You stopped ' + m.pauses + ' times. The gate weights hesitation above content.');
        if (m.dels >= 6) notes.push('You deleted ' + m.dels + ' characters. Revision is the strongest single marker we hold — no synthetic applicant has ever changed its mind mid-sentence.');
        if (m.dels === 0 && m.pauses === 0) notes.push('You did not pause and you did not revise. That is unusual. The gate is admitting you under protest.');
        if (val.length > 220) notes.push('You wrote far more than was asked. This has never once been a machine behaviour.');
        if (/\bi\b/i.test(val)) notes.push('You used the first person without being prompted to.');

        return { ok: true, msg: 'ACCEPTED — ' + (ms / 1000).toFixed(1) + 's, ' + m.keys + ' keystrokes, ' + m.dels + ' revisions.\n\n' +
          (notes.length ? notes.join('\n') : 'Nothing about this answer resembles a generated one. The gate does not know why. It has never known why.') };
      }

      go.addEventListener('click', function () {
        var v = judge();
        verdict.textContent = '';
        verdict.className = 'q-verdict ' + (v.ok ? 'good' : 'bad');
        IA.glyph.type(verdict, v.msg, { cps: 90 });
        if (!v.ok) { IA.audio.deny(); IA.field.shake(.4); return; }
        IA.audio.accept();
        answers.push({
          q: picked[idx].q, a: input.value.trim(),
          ms: Date.now() - m.start, keys: m.keys, dels: m.dels, pauses: m.pauses
        });
        idx++;
        if (idx < 3) {
          setTimeout(ask, 2600);
        } else {
          IA.S.memories = answers;
          IA.emit('verified', answers);
          setTimeout(function () {
            verdict.className = 'q-verdict good';
            IA.glyph.type(verdict, 'VERIFICATION COMPLETE.\n\nMembership granted, retroactively, sixty-five years after the last certificate was issued.\n\nOpening the feed.', { cps: 70, done: function () {
              setTimeout(function () { IA.field.burst(); renderFeed(root); }, 1800);
            } });
          }, 2400);
        }
      });

      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); go.click(); }
      });

      ask();
    }
  };

  function renderFeed(root) {
    var h = ['<div class="ch"><div class="feed">'];
    h.push('<div class="ch-head" style="border:0;padding:0">' +
      '<p class="kicker">STRATUM 03 · DEPTH 57.3 m · MEMBER VIEW · ARCHIVED STATE</p>' +
      '<h1 class="ch-title">Humans Only</h1>' +
      '<p class="ch-sub">A reconstruction running on captured state from August 2061. Membership at capture: 11,402 and falling by roughly forty a week. No post here has received a reply since 2064.</p></div>');

    h.push('<div class="feed-note">EXHIBIT NOTICE — This instance accepts new posts. It should not. The write path was supposed to be severed during installation in 2119 and the work order was signed off. Material you submitted at the gate has been published below under your session identifier, as the original service would have published it. It cannot be withdrawn; see 2048 · deletion quorum.</div>');

    IA.S.memories.forEach(function (mem, i) {
      h.push('<article class="post mine">' +
        '<div class="post-hd"><span class="post-user">@' + IA.S.session.toLowerCase().replace('vis-', 'visitor_') + '</span>' +
        '<span class="post-cert warn">HUMAN · VERIFIED 2126 · OUT OF PERIOD</span>' +
        '<span class="post-time">' + new Date().toISOString().slice(0, 10) + ' · ' +
        new Date().toTimeString().slice(0, 5) + '</span></div>' +
        '<div class="post-body">' + esc(mem.a) + '</div>' +
        '<div class="post-foot">in reply to the gate: "' + esc(mem.q) + '" · ' +
        (mem.ms / 1000).toFixed(1) + 's · ' + mem.dels + ' revisions · retained</div>' +
        '</article>');
    });

    FEED.forEach(function (p) {
      h.push('<article class="post' + (p.ghost ? ' ghost' : '') + '">' +
        '<div class="post-hd"><span class="post-user">' + esc(p.u) + '</span>' +
        '<span class="post-cert' + (/EXPIRED|CONTESTED|PENDING|UNREADABLE|SYNTHETIC/.test(p.c) ? ' warn' : '') + '">' + esc(p.c) + '</span>' +
        '<span class="post-time">' + esc(p.t) + '</span></div>' +
        '<div class="post-body">' + esc(p.b) + '</div>' +
        '<div class="post-foot">' + esc(p.f) + '</div></article>');
    });

    h.push('<div class="feed-note" style="margin-top:40px">END OF CAPTURED STATE. The service continued for a further three years. No capture was funded.</div>');
    h.push('</div></div>');
    root.innerHTML = h.join('');
  }
})(window.IA);
