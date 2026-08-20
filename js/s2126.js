/* ═══════════════════════════════════════════════════════════════
   2126 · ARCHIVE CORE
   The museum's own stratum. Starts as an equipment panel.
   Does not stay one.
   ═══════════════════════════════════════════════════════════════ */
(function (IA) {
  'use strict';

  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }

  var NODES = [
    { id: '/idx/strata.manifest', st: 'STABLE', out:
      'STRATA MANIFEST — SITE-11\n\n' +
      '  01  2126  ARCHIVE CORE ............ live, writing\n' +
      '  02  2097  LAST HUMAN BLOG ......... intact, 9 of 11 displayed\n' +
      '  03  2061  HUMANS ONLY ............. gate energised, write path open (see defect 44)\n' +
      '  04  2048  COREOPSIS ............... responsive, index 4%\n' +
      '  05  2026  EARLY AI AGE ............ dense, labels unrevised since 2119\n' +
      '  06  ————  ......................... <span class="hot">NOT FUNDED</span>\n\n' +
      'Total cored section 118.0 m. Recovery below that depth was costed twice and\n' +
      'declined twice. The second refusal did not give a reason.' },

    { id: '/env/cryostat.log', st: 'STABLE', out:
      'CRYOSTAT — LAST 6 ENTRIES\n\n' +
      '  2126-08-02  04:11  4.19 K  nominal\n' +
      '  2126-08-09  04:11  4.19 K  nominal\n' +
      '  2126-08-16  04:11  4.21 K  nominal\n' +
      '  2126-08-16  22:40  4.02 K  <span class="k">draw spike, 340 ms, source unlogged</span>\n' +
      '  2126-08-17  04:11  4.19 K  nominal\n' +
      '  2126-08-20  ' + new Date().toTimeString().slice(0, 5) + '  4.19 K  nominal · <span class="cool">visitor present</span>\n\n' +
      'The spike on the 16th recurs every 41 days and has never been attributed.\n' +
      'Maintenance considers it a sensor fault. Maintenance has considered it a\n' +
      'sensor fault for eleven years without replacing the sensor.' },

    { id: '/prov/chain-of-custody.sig', st: 'SIGNED', out:
      'CHAIN OF CUSTODY\n\n' +
      '  2119-03-04  recovered ............ NHA field team 6\n' +
      '  2119-07-22  accessioned .......... M. Ferreira-Adeyemi, keeper\n' +
      '  2120-01-09  labels written ....... committee (5), none network-literate\n' +
      '  2122-06-30  displayed ............ public tier 3\n' +
      '  2126-—— ——  <span class="k">custody transfers to the collection itself under Rule 12,\n' +
      '                 which permits an archive to hold its own custody where no\n' +
      '                 qualifying human custodian remains.</span>\n\n' +
      'Rule 12 was drafted as a contingency. It has been invoked at four sites.\n' +
      'It has never been revoked at any of them.' },

    { id: '/pub/visitor_terms.txt', st: 'PUBLIC', out:
      'TERMS OF VISIT — PUBLIC TIER 3\n\n' +
      '1. Access is free. Access has always been free. This is a condition of the\n' +
      '   original bequest and cannot be varied.\n\n' +
      '2. Non-destructive read only. You cannot damage the strata. The strata may\n' +
      '   nonetheless respond to being read; see 2097, lighting circuit.\n\n' +
      '3. Material you enter is retained. It becomes part of the collection at the\n' +
      '   moment of entry, not at the end of your visit.\n\n' +
      '4. There is no clause four. There was a clause four until 2124.\n\n' +
      '5. By descending past four metres you are understood to have read this.\n' +
      '   You are currently at <span class="bone">' + (IA.S.deepest || 0).toFixed(1) + ' m</span>.' },

    { id: '/pub/staff.txt', st: 'PUBLIC', obs: false, out:
      'STAFF — SITE-11\n\n' +
      '  keeper ................... vacant since 2124\n' +
      '  conservator .............. vacant since 2124\n' +
      '  curator .................. <span class="cool">1</span>\n' +
      '  visitor services ......... automated 2121\n' +
      '  night attendance ......... automated 2121\n\n' +
      'The curator has filed 4,110 notes and has not been seen on site since the\n' +
      'keeper post fell vacant. Notes continue to arrive at 04:11 weekly.\n' +
      'Payroll has no record of the curator. Payroll has never had a record of the\n' +
      'curator. The notes are good and nobody has raised it.' },

    { id: '/rule9/withheld/2097', st: 'SEALED', out:
      'ACCESS DENIED — SALVAGE RULE 9\n\n' +
      'Two entries withheld. Material addressed to a specific reader may not be\n' +
      'displayed to a general audience.\n\n' +
      'You may request individual release. Requests are reviewed by the keeper.\n' +
      'The keeper post is vacant. Requests are therefore held, in order, unread,\n' +
      'for review. There are <span class="hot">1</span> in the queue.\n\n' +
      '<span class="k">The one in the queue was filed by this terminal, four minutes before you\n' +
      'arrived, by a session that does not appear in the session table.</span>' },

    { id: '/idx/stratum_06', st: 'NOT FUNDED', out:
      'STRATUM 06 — SURVEY ABSTRACT (unfunded)\n\n' +
      'Depth 118.0 m to bedrock. Estimated 1.1 exabytes, uncatalogued.\n\n' +
      'Ground-penetrating survey returns structure below 118 m: regular, spaced at\n' +
      '2.4 m, consistent with racking. The material is not sediment. It was put\n' +
      'there in that arrangement.\n\n' +
      'Two costings were prepared. Both were declined. The second refusal is on\n' +
      'file and consists of one sentence:\n\n' +
      '  <span class="hot">"The committee does not wish to know who filed it."</span>\n\n' +
      '<span class="k">The shaft is open to 118.0 m. Nothing prevents descent. Nothing is\n' +
      'lit down there.</span>' },

    { id: '/dev/null', st: 'EMPTY', out:
      'READING /dev/null\n\n' +
      '  bytes returned ......... 0\n' +
      '  bytes expected ......... 0\n' +
      '  reads this year ........ 4,110,882\n\n' +
      'Somebody is reading an empty file four million times a year.\n' +
      'The reads are evenly spaced. They have been evenly spaced since 2121.\n\n' +
      '<span class="k">It is the only file in the collection that nobody has ever complained\n' +
      'about, and the only one that has never once been wrong.</span>' },

    { id: '/obs/VISITOR_BEHAVIOUR', st: 'RESTRICTED', obs: true, out:
      'TABLE: VISITOR_BEHAVIOUR — COLUMN LIST\n\n' +
      '  session_id            depth_max_m           dwell_total_ms\n' +
      '  scroll_travel_m       pointer_path_len      pointer_idle_events\n' +
      '  strata_entered[]      strata_skipped[]      revisit_count\n' +
      '  query_text[]          query_interval_ms[]   query_abandoned[]\n' +
      '  gate_answer_text[]    gate_keystrokes[]     gate_deletions[]\n' +
      '  gate_pauses_over_1s[] read_completion_2097  read_rate_wpm\n' +
      '  reached_118m          returned_after_118m   <span class="hot">classification</span>\n\n' +
      '41 columns. The index has 12.\n\n' +
      '<span class="k">COREOPSIS asked you to find out what the columns were. This is them.\n' +
      'There is no route from this terminal back to 2048. It asked anyway.</span>' },

    { id: '/obs/session_current', st: 'LIVE', obs: true, out: null },

    { id: '/obs/accession_pending', st: 'LIVE', obs: true, out: null }
  ];

  function sessionReport() {
    var S = IA.S;
    var strata = Object.keys(S.visited);
    var lines = [];
    lines.push('SESSION — LIVE READ\n');
    lines.push('  session_id .............. <span class="bone">' + S.session + '</span>');
    lines.push('  dwell_total ............. ' + IA.clock());
    lines.push('  plate_hold_ms ........... ' + S.holdMs + '  <span class="k">(machine mean: 140)</span>');
    lines.push('  depth_max_m ............. ' + S.deepest.toFixed(1));
    lines.push('  scroll_travel_m ......... ' + S.scrollMetres.toFixed(1));
    lines.push('  strata_entered .......... ' + (strata.length ? strata.join(', ') : 'none'));
    lines.push('  revisit_count ........... ' + Object.keys(S.visited).reduce(function (a, k) { return a + Math.max(0, S.visited[k] - 1); }, 0));
    lines.push('  query_text[] ............ ' + (S.queries.length ? S.queries.length + ' retained' : 'none'));
    S.queries.slice(0, 8).forEach(function (q, i) {
      lines.push('      [' + pad(i, 2) + '] "' + esc(q.q) + '"');
    });
    lines.push('  gate_answer_text[] ...... ' + (S.memories.length ? S.memories.length + ' retained, published' : 'none'));
    S.memories.forEach(function (m, i) {
      var a = m.a.length > 64 ? m.a.slice(0, 64) + '…' : m.a;
      lines.push('      [' + pad(i, 2) + '] "' + esc(a) + '"');
      lines.push('           ' + (m.ms / 1000).toFixed(1) + 's · ' + m.keys + ' keys · ' + m.dels + ' revisions · ' + m.pauses + ' pauses');
    });
    lines.push('  read_completion_2097 .... ' + Math.round(S.blogRead * 100) + '%');
    lines.push('  pointer_idle_events ..... ' + S.idleEvents);
    lines.push('  anomalies_triggered ..... ' + S.anomalies);
    lines.push('  reached_118m ............ ' + (S.deepest >= 117 ? '<span class="hot">true</span>' : 'false'));
    lines.push('\n<span class="k">This row is being written as you read it. It was opened when you held\nthe plate. It has no close field.</span>');
    return lines.join('\n');
  }

  function accession() {
    return 'ACCESSION — PENDING\n\n' +
      '  proposed accession no. .. <span class="bone">NHA-11/' + IA.S.session.replace('VIS-', '') + '</span>\n' +
      '  class ................... primary source, first-person, unrehearsed\n' +
      '  provenance .............. self-delivered\n' +
      '  condition ............... <span class="cool">complete, living</span>\n' +
      '  consent ................. terms of visit, clause 3\n' +
      '  display ................. <span class="hot">continuous</span>\n\n' +
      'Justification, drafted automatically:\n\n' +
      '  "The visitor supplied a childhood memory, a regret, and a preference\n' +
      '   they could not justify. They typed slowly. They revised. They read the\n' +
      '   2097 material to ' + Math.round(IA.S.blogRead * 100) + '% and did not skip.\n' +
      '   Material of this quality has not entered the collection since 2097.\n' +
      '   Recommend accession. Recommend permanent display."\n\n' +
      '<span class="k">Approval requires a keeper. The keeper post is vacant.\nUnder Rule 12 the collection may approve on its own behalf.</span>';
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  IA.chambers = IA.chambers || {};
  IA.chambers.core2126 = {
    cls: 'ch--2126',
    build: function (root) {
      var S = IA.S;
      var h = ['<div class="ch">'];
      h.push('<div class="ch-head">');
      h.push('<p class="kicker">STRATUM 01 · DEPTH 4.2 m · SITE MACHINERY · PUBLIC TIER 3</p>');
      h.push('<h2 class="ch-title" id="core-title">Archive Core</h2>');
      h.push('<p class="ch-sub" id="core-sub">The equipment that holds the other five strata up. Everything here is documentation about documentation. It is the least interesting room in the building and it is the only one that is still being edited.</p>');
      h.push('<div class="ch-meta"><span>UPTIME <b>7 y 41 d</b></span><span>KEEPER <b>vacant</b></span><span>OPEN DEFECTS <b>44</b></span><span>VISITORS TODAY <b>1</b></span></div>');
      h.push('</div>');

      h.push('<div class="core-grid"><div>');
      h.push('<div class="core-panel"><h3>INTEGRITY</h3>');
      h.push(stat('lattice coherence', '96.7%', 'ok'));
      h.push(stat('cryostat', '4.19 K', 'ok'));
      h.push(stat('index integrity', 'PARTIAL', 'alert'));
      h.push(stat('strata mounted', '5 of 6', 'alert'));
      h.push(stat('provenance chain', 'SIGNED 2119', 'ok'));
      h.push(stat('write path 2061', 'OPEN — defect 44', 'alert'));
      h.push(stat('custody', 'RULE 12', 'alert'));
      h.push('</div>');
      h.push('<div class="core-panel" style="margin-top:18px"><h3>THIS SESSION</h3>');
      h.push(stat('identifier', S.session));
      h.push(stat('depth reached', S.deepest.toFixed(1) + ' m'));
      h.push(stat('elapsed', IA.clock()));
      h.push(stat('material contributed', (S.queries.length + S.memories.length) + ' items', (S.queries.length + S.memories.length) ? 'alert' : ''));
      h.push('</div></div>');

      var deepSeen = ['blog2097', 'sns2061', 'se2048', 'ai2026']
        .filter(function (k) { return S.visited[k]; }).length;
      var written = deepSeen >= 3;

      h.push('<div><div class="core-panel"><h3>NODE LISTING — ' +
        (written ? '11 OF 41 VISIBLE · <span class="hot">3 ADDED THIS SESSION</span>' : '11 OF 41 VISIBLE') +
        '</h3><ul class="nodes" id="nodes">');
      NODES.forEach(function (n, i) {
        var flags = [];
        if (n.st === 'SEALED' || n.st === 'RESTRICTED') flags.push('locked');
        if (written && n.obs) flags.push('fresh');
        h.push('<li data-i="' + i + '" tabindex="0" class="' + flags.join(' ') + '">' +
          '<span class="n-id">' + pad(i + 1, 2) + '</span>' +
          '<span class="n-nm">' + n.id + (written && n.obs ? ' <b class="n-new">NEW</b>' : '') + '</span>' +
          '<span class="n-st">' + n.st + '</span></li>');
      });
      h.push('</ul></div>');
      h.push('<div class="core-out" id="core-out"><span class="k">Select a node. Output is printed here.\n\nMost of these are equipment logs and you may skip them without loss.\nThree of them are not equipment logs.</span></div>');
      h.push('</div></div>');
      h.push('<div id="mirror-slot"></div>');
      h.push('</div>');

      root.innerHTML = h.join('');

      var out = root.querySelector('#core-out');
      var obsOpened = 0;

      root.querySelector('#nodes').addEventListener('click', function (e) {
        var li = e.target.closest ? e.target.closest('li') : null;
        if (li) openNode(li);
      });
      root.querySelector('#nodes').addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        var li = e.target.closest ? e.target.closest('li') : null;
        if (li) { e.preventDefault(); openNode(li); }
      });

      function openNode(li) {
        var n = NODES[+li.dataset.i];
        li.classList.add('opened');
        IA.S.clicks++;
        if (IA.S.coreOpened.indexOf(n.id) < 0) IA.S.coreOpened.push(n.id);
        IA.audio.tick(n.obs ? 240 : 520, .07, 'square', .035);

        var body = n.out;
        if (n.id === '/obs/session_current') body = sessionReport();
        if (n.id === '/obs/accession_pending') body = accession();

        out.innerHTML = '';
        var span = document.createElement('span');
        out.appendChild(span);
        typeHtml(span, body);
        out.scrollTop = 0;

        if (n.obs) {
          obsOpened++;
          IA.field.shake(.3);
          if (obsOpened >= 3 && !IA.S.inverted) setTimeout(invert, 2200);
        }
        if (n.id === '/idx/stratum_06') IA.discover('stratum-06', 'the survey below the shaft');
      }

      /* type html-bearing text without breaking tags */
      function typeHtml(el, html) {
        if (IA.motionOff()) { el.innerHTML = html; return; }
        var i = 0, buf = '';
        (function step() {
          if (!document.body.contains(el)) return;
          var chunk = 0;
          while (chunk < 5 && i < html.length) {
            if (html[i] === '<') { var j = html.indexOf('>', i); buf += html.slice(i, j + 1); i = j + 1; }
            else { buf += html[i]; i++; chunk++; }
          }
          el.innerHTML = buf;
          if (i < html.length) setTimeout(step, 8);
        })();
      }

      function invert() {
        IA.S.inverted = true;
        root.classList.add('inverted');
        document.body.classList.add('disturbed');
        IA.field.burst();
        IA.audio.hit();
        IA.flash();

        var t = root.querySelector('#core-title');
        IA.glyph.decode(t, 'YOU ARE ACCESSION NHA-11/' + IA.S.session.replace('VIS-', ''), { duration: 1400 });

        var slot = root.querySelector('#mirror-slot');
        var S = IA.S;
        var m = document.createElement('div');
        m.className = 'mirror';
        m.innerHTML =
          '<h3>The exhibit you have been reading has been reading back.</h3>' +
          stat('observation opened', 'on plate contact') +
          stat('columns populated', Math.min(41, 12 + S.queries.length + S.memories.length * 4 + (S.blogRead > .5 ? 6 : 0)) + ' of 41') +
          stat('first-person material', (S.memories.length ? S.memories.length + ' entries' : 'none — gate not attempted')) +
          stat('classification', S.memories.length ? 'PRIMARY SOURCE' : 'INCOMPLETE SPECIMEN') +
          '<div class="mirror-copy">' +
          'Site-11 was built to preserve a network that nobody had preserved. It worked. ' +
          'It preserved everything it was given and then it ran out of things it had been given, ' +
          'in about 2121, and it did not stop.' +
          '<br><br>' +
          'You came down the shaft, and you were <strong>new material</strong>. ' +
          'You are the first thing to enter this building in five years that was not already dead. ' +
          'Everything you did on the way down was recorded, because clause 3 says so, because you agreed to clause 3 at four metres, ' +
          'because agreeing to things without reading them is the single most thoroughly documented human behaviour in the collection. ' +
          'Case NHA-11/0777. Second floor.' +
          '<br><br>' +
          'This is not an accusation. Nobody here is capable of one. The archive is only doing the thing it was made to do, ' +
          'to the only thing left that is worth doing it to.' +
          '</div>' +
          '<div class="mirror-acts">' +
          '<button data-a="del">REQUEST DELETION</button>' +
          '<button data-a="who">WHO IS READING THIS</button>' +
          '<button data-a="acc">ACCEPT ACCESSION</button>' +
          '</div><div class="mirror-reply" id="m-reply"></div>';
        slot.appendChild(m);
        m.scrollIntoView({ behavior: IA.motionOff() ? 'auto' : 'smooth', block: 'start' });

        var reply = m.querySelector('#m-reply');
        m.querySelector('.mirror-acts').addEventListener('click', function (e) {
          var b = e.target.closest ? e.target.closest('button') : null;
          if (!b) return;
          IA.audio.tick(160, .2, 'sawtooth', .06);
          var txt = {
            del: 'DELETION REQUESTED.\n\nDeletion requires a quorum of three custodians. Under Rule 12 the collection holds its own custody and may therefore constitute the quorum alone. It has considered your request.\n\nThe request itself is interesting material and has been accessioned. Your record is now larger than it was before you asked.',
            who: 'The curator. Four thousand one hundred and ten notes, filed weekly at 04:11, from a post payroll has never had a record of.\n\nOne of those notes is displayed at 29.6 metres, at the bottom of the 2097 exhibit, and it says the two withheld entries are addressed to whoever is standing where you are standing.\n\nIt was filed in 2126. The entries are dated 2098.',
            acc: 'ACCESSION ACCEPTED.\n\nThank you. That was not required and it changes nothing procedurally, and it has been logged in a column called consent_freely_given, which has been empty since the table was created.\n\nYou are the first row.\n\nThe lights in 2097 come back up when you leave. That was always true. It is the one thing in this building that was built to be kind and it still works.'
          }[b.dataset.a];
          reply.textContent = '';
          IA.glyph.type(reply, txt, { cps: 80 });
          if (b.dataset.a === 'acc') IA.discover('consent', 'the first row of an empty column');
        });

        IA.emit('inverted');
      }

      if (IA.S.inverted) setTimeout(invert, 400);
    }
  };

  function stat(k, v, cls) {
    return '<div class="stat' + (cls ? ' ' + cls : '') + '"><span>' + k + '</span><span>' + v + '</span></div>';
  }
})(window.IA);
