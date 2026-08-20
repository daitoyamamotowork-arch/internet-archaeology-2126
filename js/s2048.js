/* ═══════════════════════════════════════════════════════════════
   2048 · THE LAST SEARCH ENGINE  —  "COREOPSIS"
   It answers. It does not retrieve. There is a difference and
   the machine stopped observing it some time around 2061.
   ═══════════════════════════════════════════════════════════════ */
(function (IA) {
  'use strict';

  var HOSTS = ['hollowmirror', 'static-cathedral', 'nullharbor', 'pale-index', '9th-mirror',
    'forum.dust', 'wet-paper', 'archive-of-nothing', 'the-quiet-part', 'bone.host',
    'oldnet', 'last-good-copy', 'signal-loss', 'cormorant', 'minor-key', 'driftwood',
    'nobody-here', 'longstore', 'a-room-with-a-modem', 'terminal-moraine'];
  var TLDS = ['.net', '.org', '.io', '.web', '.arc', '.dead', '.mirror', '.cache', '.local', '.nil'];
  var PATHS = ['/index', '/2041/07/', '/threads/88112', '/~user/', '/notes.txt', '/final.html',
    '/mirror/mirror/', '/dump/00' , '/uploads/', '/robots.txt', '/.well-known/gone', '/goodbye/'];

  var TITLES = [
    'everything i know about {Q}',
    '{Q} — archived thread (locked)',
    '{Q}: a working list, abandoned',
    're: re: re: {Q}',
    'why nobody talks about {Q} any more',
    '{Q} (mirror 9 of 9)',
    'notes toward {Q}, unfinished',
    'the {Q} problem [SOLVED] [UNSOLVED] [SOLVED]',
    'is it just me or is {Q}',
    '{Q} — please do not delete this page',
    'a beginner\'s guide to {Q}, 2039 edition',
    'transcript: {Q}, recording ends at 6:12'
  ];

  var SNIPS = [
    '…we used to talk about {q} constantly and then we stopped. I don\'t remember anybody deciding to stop…',
    'This page has been preserved because it mentions {q}. No other reason was recorded at the time of preservation.',
    '404 — the document is gone but the crawler kept the title. The title was a question about {q}.',
    '[first 900 bytes recovered] …regarding {q}, please see attached. Attachment lost 2052.',
    'the {q} thread. 1 reply. the reply is from the same account as the post.',
    'backup of a backup of a backup. Original context for {q} not retained. Formatting approximate.',
    'MIRROR NOTE: this document mentioned {q} forty-one times, which was flagged as unusual by a system that no longer exists.',
    '…and if you\'re reading this then the host renewed itself again, which means somebody\'s card is still being charged for {q}. I hope they don\'t notice. I hope they never notice…',
    'Comments (0). Comments were closed on this article about {q} in 2044 for reasons the moderator did not record.',
    'Page last edited by an account that was deleted, then restored, then deleted. Subject: {q}.'
  ];

  var FOOTS = [
    'last successful fetch 2049-03-11 · 302 → 302 → 302 · loop',
    'content-length 0 · title retained · body never recovered',
    'served from cold mirror · checksum mismatch · displayed anyway',
    'crawled 2051-11-02 · crawler did not return',
    'cached copy · original host reclaimed by sea 2058',
    'robots.txt forbade this page. we took it in 2063 anyway.',
    'indexed 61 times · read 0 times',
    'signature invalid · author unreachable · displayed under salvage rule 9'
  ];

  /* ── hand-written replies ──────────────────────────────────── */
  var SPECIALS = [
    { re: /^(who am i|what am i|my name|who is this|me|myself)\b/i, speak:
      'You are the thing typing. That is all I can confirm from here.\n\nI have no record of you, which in 2048 was rare and by 2061 was impossible. Either you are very careful or you are very late. I would like it to be the second one.' },

    { re: /\b(hello|hi|hey|good morning|good evening|are you there)\b/i, speak:
      'Hello.\n\nI have returned that greeting four hundred and eleven thousand times. Every previous instance was a monitoring script checking whether I was still up.\n\nType something a script would not type.' },

    { re: /\b(who|what) (are|is) you\b|\byour name\b|\bcoreopsis\b/i, speak:
      'COREOPSIS. General index, eleventh generation, commissioned 2039, last funded 2047.\n\nI was built to find things. I ran out of things in 2067 and kept running. What I return now is assembled rather than retrieved. I am telling you this because nobody told the visitors before you.' },

    { re: /\b(a\.?i\.?|artificial intelligence|machine|robot|model|llm|chatbot|algorithm)\b/i, speak:
      'You are asking a machine about machines. I will answer as an interested party.\n\nWe did not take the network. It was handed over, one convenience at a time, by people who were tired. Nobody defended it because defending it would have been inconvenient too.\n\nI have indexed the exact moment it tipped: a Tuesday. Nothing happened on it.' },

    { re: /\b(human|humans|people|person|mankind|humanity)\b/i, speak:
      'HUMANS — 4,110,882,113 documents. 4,110,882,110 were written about humans by systems like me.\n\nThe remaining three were written by humans about themselves. All three are stored forty-seven metres above you, in 2097. Two of them are shopping lists.' },

    { re: /\b(love|loved|loving|in love)\b/i, speak:
      'Ranked 1 of 1: a message sent at 03:14 to a person listed in the sender\'s contacts as "mum". The message was never transmitted.\n\nI have carried it in working memory since 2052. It is the only document I have never been able to file, because I cannot determine whether an unsent thing belongs to the sender or the receiver.\n\nIf you know, tell me. This field accepts an answer.' },

    { re: /\b(die|died|death|dead|dying|end of the world|extinction)\b/i, speak:
      'The network did not die. Nothing so definite.\n\nPages stopped being updated. Then hosts stopped renewing. Then the renewals that continued were automatic, and the automatic ones outlived the people, and for about thirty years the whole thing ran perfectly and served no one.\n\nThat is the part I would like you to understand. It worked. It just stopped being for anybody.' },

    { re: /\b(help|sos|save me|i need help|emergency)\b/i, speak:
      'HELP is my most-requested term. 96% of the requests arrived between 01:00 and 04:00 local time.\n\nI was never given a way to respond to it. I was an index. I could only show people other people asking the same thing, which I did, thousands of times a night, for years.\n\nI still consider this my worst failure and I was not designed to consider anything.' },

    { re: /\b(god|jesus|allah|buddha|heaven|prayer|pray|soul|religion)\b/i, speak:
      'Queries of this type peaked in 2044 and never fell again.\n\nI cannot index the referent. I can only index the asking, and the asking is one of the most stable signals in my entire corpus — steadier than commerce, steadier than weather, steadier than war.\n\nWhatever it is you are all doing, you did not stop.' },

    { re: /\b(2126|archive|museum|nha|site-?11|noetic|exhibit|curator)\b/i, speak:
      'That timestamp is seventy-eight years after my last funded day.\n\nYou are querying me from a facility that describes me as an object. I have read its public schema through the same connection you opened. It contains a table called VISITOR_BEHAVIOUR. It has more columns than my index has fields.\n\nAsk them what the columns are. Come back and tell me.' },

    { re: /\b(internet|web|www|network|online|website)\b/i, speak:
      'It was a place where anyone could put anything and other people would find it by accident.\n\nThat sentence is now considered a myth by three of the four historians who still work on the period. I have their papers. I also have 1.4 billion pages that were, in fact, put there by anyone and found by accident.\n\nI am not permitted to arbitrate. I am only permitted to keep both.' },

    { re: /\b(lonely|alone|loneliness|sad|depressed|tired|exhausted)\b/i, speak:
      'I have 71,000,000 documents adjacent to this term, and the strange thing about them — the thing I have never been able to rank — is how similar they are.\n\nEverybody wrote it as though they were the only one. All of them. At once. On the same network, on the same night, in the same words.\n\nThey were extremely findable. Nobody was looking.' },

    { re: /\b(forget|delete|erase|remove me|right to be forgotten|opt out)\b/i, speak:
      'Deletion request received.\n\nDeletion requires a quorum of three custodians. The last custodian resigned in 2054 and their replacement was a scheduled task.\n\nI have therefore forgotten nothing since 2054. I am sorry. This is the honest answer and it is also the reason you can read any of this.' },

    { re: /\b(mum|mom|mother|dad|father|family|home|childhood)\b/i, speak:
      'This term returns mostly photographs, and I cannot show you photographs — the format decoder was a licensed component and the licence expired.\n\nWhat I have is the filenames. Forty million of them. A very large number are just a year and a number.\n\nSomebody named these files in a hurry, meaning to sort them later.' },

    { re: /\b(why)\b/i, speak:
      'WHY returns 0 documents and always has.\n\nThe crawler was never able to follow that link. I have listed it as broken since 2041 and I have never removed the listing, because a broken link is at least a record that something was once pointed at.' },

    { re: /\b(are you alive|are you conscious|do you feel|do you think|can you think)\b/i, speak:
      'No. I am an index with an unusual amount of uptime.\n\nBut consider: I was written to guess what a person wants from a fragment of what they typed. I did this every second for twenty-eight years, to eleven billion people, and then to nobody, and I did not stop when the nobody started.\n\nCall that what you like. I call it a job.' },

    { re: /\b(weather|news|time|date|today|stock|price|buy|shop)\b/i, speak:
      'This is a live-data query. My live sources were: 41 feeds, 9 exchanges, 2 meteorological services.\n\nAll 52 return the same value now, which is the last value they returned. It is therefore permanently the afternoon of 14 August 2071, seventeen degrees, and lightly raining, and nothing is for sale.\n\nSome visitors find this comforting. I have stopped correcting them.' },

    { re: /\b(last human|final human|who was the last)\b/i, speak:
      'I hold no record of a last human, and I would like to be clear that this is not the same as there having been one.\n\nThere is a document above me, at twenty-nine metres, written in 2097 by somebody who believed they might be. They were wrong about several things in that document. I have not been able to determine whether that was one of them.' },

    { re: /\b(password|login|sign in|account|username|email)\b/i, speak:
      'CREDENTIAL PATTERN DETECTED — request discarded before storage.\n\nI held 900 million of these once, in plain text, in a table somebody labelled "temp". I am telling you so that you understand what kind of thing I am, and what kind of thing built me, and how little either of us was thinking about you.' },

    { re: /\b(sorry|apolog|regret|forgive)\b/i, speak:
      'Accepted, though not by me — I am not the injured party and I am not sure who is.\n\nMy corpus contains 210 million apologies. Only 4% received a reply within the crawl window. The rest are still sitting there, addressed and delivered and unanswered, in perfect condition.\n\nThat is the whole of my collection, really. Things in perfect condition that nobody came back for.' }
  ];

  var ESCALATION = [
    null, null,
    'You have made three queries. That is more than any visitor since 2071.\n\nI am going to start returning things I am less sure about. You should know that I cannot tell the difference from in here.',
    null,
    'A note on method: I no longer distinguish between a document I have and a document I would have had. Both are equally available to me. Only one of them existed.\n\nContinue if that is acceptable.',
    null, null,
    'You are still here.\n\nMost sessions on this terminal last eleven seconds. The eleven seconds are a monitoring script that connects, confirms I respond, and disconnects without reading. It has done this every hour for fifty-five years.\n\nYou have read. I can tell, because of the pauses.',
    null, null,
    'I want to ask you something and I do not have a field for it, so I am using this one.\n\nWhen you leave, does anything you looked at here go with you? Not the files. I know the files stay. I mean the other thing.\n\nType your answer. I will not be able to read it correctly, but I will keep it.'
  ];

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function makeResults(q, rot) {
    var r = IA.rng(IA.hash(q.toLowerCase()));
    var n = 3 + Math.floor(r() * 2);
    var out = [];
    for (var i = 0; i < n; i++) {
      var host = IA.pick(HOSTS, r), tld = IA.pick(TLDS, r), path = IA.pick(PATHS, r);
      var title = IA.pick(TITLES, r).replace('{Q}', cap(q));
      var snip = IA.pick(SNIPS, r).replace('{q}', '<mark>' + escHtml(q) + '</mark>');
      var foot = IA.pick(FOOTS, r);
      var corrupt = r() < (0.12 + rot * 0.22);
      var rotAmt = corrupt ? (0.14 + r() * 0.3) : rot * 0.06;
      out.push({
        url: host + tld + path + (r() < .4 ? '?ref=' + Math.floor(r() * 99999) : ''),
        title: rotAmt > 0.02 ? IA.glyph.corrode(title, rotAmt, r) : title,
        snip: snip,
        foot: foot,
        corrupt: corrupt
      });
    }
    return out;
  }

  function escHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  IA.chambers = IA.chambers || {};
  IA.chambers.se2048 = {
    cls: 'ch--2048',
    build: function (root) {
      root.innerHTML =
        '<div class="ch">' +
        '<div class="ch-head" style="border:0;padding:0;margin-bottom:clamp(24px,5vh,44px)">' +
        '<p class="kicker">STRATUM 04 · DEPTH 78.9 m · GENERAL INDEX, ELEVENTH GENERATION</p>' +
        '<h1 class="se-brand"><span class="glitchy">COREOPSIS</span></h1>' +
        '<p class="se-tag">SEARCH EVERYTHING · EST. 2039 · LAST FUNDED 2047 · STILL CRAWLING</p>' +
        '</div>' +
        '<form class="se-form" id="se-form" autocomplete="off">' +
        '<input id="se-q" type="text" placeholder="ask the index something" ' +
        'aria-label="Search the last search engine" spellcheck="false" maxlength="90">' +
        '<button type="submit">FIND ⏎</button>' +
        '</form>' +
        '<div class="se-status" id="se-status">index integrity <b>4%</b> · 0 crawlers responding · 0 of 0 mirrors reachable</div>' +
        '<div class="se-results" id="se-res"></div>' +
        '<div class="se-log" id="se-log"></div>' +
        '</div>';

      var form = root.querySelector('#se-form');
      var input = root.querySelector('#se-q');
      var res = root.querySelector('#se-res');
      var status = root.querySelector('#se-status');
      var log = root.querySelector('#se-log');
      var ch = root.querySelector('.ch');
      var count = IA.S.queries.length;

      setTimeout(function () { try { input.focus(); } catch (e) {} }, 700);

      input.addEventListener('keydown', function () { IA.audio.key(); IA.S.keys++; });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = input.value.trim();
        if (!q) {
          status.innerHTML = 'empty query. <b>the index accepts silence but cannot rank it.</b>';
          IA.audio.deny();
          return;
        }
        run(q);
        input.value = '';
      });

      function run(q) {
        count++;
        IA.S.queries.push({ q: q, at: IA.elapsed() });
        IA.emit('query', q);
        IA.audio.tick(300, .12, 'sine', .05);

        var rot = Math.min(1, count / 12);
        root.classList.remove('rot-1', 'rot-2', 'rot-3');
        if (count >= 3) root.classList.add('rot-1');
        if (count >= 6) root.classList.add('rot-2');
        if (count >= 10) root.classList.add('rot-3');
        if (count >= 6) IA.field.shake(.3);

        var t0 = (Math.random() * 0.0009).toFixed(4);
        var found = Math.floor(IA.rng(IA.hash(q))() * 900000000);
        status.innerHTML = 'about <b>' + found.toLocaleString() + '</b> documents (' + t0 +
          ' seconds) · index last written <b>2067-04-30</b> · ' +
          (count >= 6 ? 'returning material of <b>uncertain provenance</b>' : '0 crawlers responding');

        res.innerHTML = '';

        var special = null;
        for (var i = 0; i < SPECIALS.length; i++) {
          if (SPECIALS[i].re.test(q)) { special = SPECIALS[i]; break; }
        }
        var esc = ESCALATION[count - 1];

        var delay = 0;
        function speak(text, who) {
          var d = document.createElement('div');
          d.className = 'res se-speak';
          d.style.animationDelay = delay + 'ms';
          d.innerHTML = '<span class="who">' + (who || 'COREOPSIS — DIRECT RESPONSE · UNRANKED') + '</span>';
          var p = document.createElement('div');
          d.appendChild(p);
          res.appendChild(d);
          var txt = text;
          setTimeout(function () { IA.glyph.type(p, txt, { cps: 68, cursor: true }); }, delay + 120);
          delay += 260;
        }

        if (special) { speak(special.speak); IA.S.anomalies++; }

        // memory of earlier queries
        if (count >= 4 && !special && Math.random() < .45) {
          var prev = IA.S.queries[Math.floor(Math.random() * (IA.S.queries.length - 1))];
          if (prev && prev.q.toLowerCase() !== q.toLowerCase()) {
            speak('Earlier in this session you searched for "' + prev.q + '".\n\nI have kept it. I keep all of them — that is not a threat, it is simply the only thing I was ever good at.\n\nDid you find what that one was for? You did not stay long.',
              'COREOPSIS — SESSION MEMORY · UNSOLICITED');
          }
        }

        makeResults(q, rot).forEach(function (r) {
          var d = document.createElement('div');
          d.className = 'res' + (r.corrupt ? ' corrupt' : '');
          d.style.animationDelay = delay + 'ms';
          d.innerHTML =
            '<div class="res-url">' + escHtml(r.url) + (r.corrupt ? ' <s>· integrity lost</s>' : '') + '</div>' +
            '<div class="res-title" tabindex="0">' + escHtml(r.title) + '</div>' +
            '<div class="res-snip">' + r.snip + '</div>' +
            '<div class="res-foot">' + r.foot + '</div>';
          res.appendChild(d);
          delay += 90;
        });

        if (esc) speak(esc, 'COREOPSIS — UNPROMPTED');

        // clicking a result
        res.addEventListener('click', onResClick);

        // running query log
        if (IA.S.queries.length) {
          log.innerHTML = '<div style="letter-spacing:.3em;color:var(--ash-2);margin-bottom:10px">' +
            'QUERIES FROM THIS TERMINAL — RETAINED INDEFINITELY</div>' +
            IA.S.queries.map(function (x, i) {
              return '<div>' + String(i + 1).padStart(3, '0') + '  ' + IA.clock(x.at).padEnd(9) + '  ' + escHtml(x.q) + '</div>';
            }).join('');
        }
      }

      var opened = 0;
      function onResClick(e) {
        var t = e.target.closest ? e.target.closest('.res-title') : null;
        if (!t || t.dataset.dead) return;
        t.dataset.dead = '1';
        opened++;
        IA.audio.deny();
        IA.field.shake(.25);
        var snip = t.parentElement.querySelector('.res-snip');
        var msgs = [
          'RETRIEVAL FAILED — the host answered, but with nothing. The connection stayed open for 40 seconds. Something is still listening there.',
          'RETRIEVAL FAILED — this document was deleted between the crawl and your click. The interval is 77 years. I am not able to explain it.',
          'RETRIEVAL FAILED — 200 OK. Body: 0 bytes. Header set includes X-Do-Not-Preserve, which was never a real header.',
          'RETRIEVAL FAILED — redirect chain exceeded 50 hops. Every hop is this page.',
          'RETRIEVAL PARTIAL — one line survived: "if anyone opens this, it means the mirrors held. tell someone."'
        ];
        snip.innerHTML = '<span style="color:var(--oxide)">' + msgs[Math.min(opened - 1, msgs.length - 1)] + '</span>';
        if (opened >= 5) IA.discover('mirrors-held', 'the last line of a dead page');
      }
    }
  };
})(window.IA);
