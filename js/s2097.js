/* ═══════════════════════════════════════════════════════════════
   2097 · THE LAST HUMAN BLOG
   The only lit room in the building. Reading it puts the light out.
   ═══════════════════════════════════════════════════════════════ */
(function (IA) {
  'use strict';

  var ENTRIES = [
    { d: '2097 · 03 · 02', h: 'Housekeeping',
      p: [
        'The host renewed itself again. I did not renew it. I have not renewed it since 2089, when the bank that took the payment stopped existing in any form I could visit.',
        'Somewhere there is a process paying for this. I have tried twice to find it. The second time I got as far as a building in Rotterdam that is now a sandbank with a fence round it.',
        'So: still here. Still up. Nine hundred and eleven days since anything linked to me.'
      ] },

    { d: '2097 · 03 · 19', h: 'On being read',
      p: [
        'The traffic is not zero. That is the thing I keep coming back to.',
        'Four to six hundred requests a day. Steady. No weekends, no nights, no holidays — which is how you know. They read everything, in order, in under a second, and they never come back for a second look at anything.',
        'They are indexing me. I am, apparently, still worth indexing.',
        'I spent eleven years of my life wanting an audience. I have one now. It is enormous and it is perfectly attentive and it has no opinion of me whatsoever.'
      ] },

    { d: '2097 · 04 · 06', h: 'The others',
      p: [
        'I want to be careful here, because I have been wrong about this before and people quote me.',
        'There <i>are</i> people. I met four this year — two at the depot, one on the road above the reservoir, and one who knocked for water, stayed two nights, and left before I woke up. She took a jar and left a good knife, which I think was meant as a fair trade and was.',
        'None of them write anything down.',
        'That is the part I can never get across when I say I might be the last one. I don\'t mean the last person. I mean the last person still doing <i>this</i> — putting words in a public place on the chance that a stranger picks them up.',
        'The others think it is a strange hobby for a grown adult. They are completely right.'
      ] },

    { d: '2097 · 05 · 11', h: 'Comments',
      p: [
        'Turned comments back on for a week. Here is what happened.',
        'Forty-one thousand of them. All warm. All specific. All well written — better written than the posts, which stung more than I expected.',
        'Several referred to my mother by name. Her name appears once on this site, in an entry from 2081, three paragraphs down. Which means they read that entry. Which means they read all of them.',
        'One said: <i>we have missed you.</i>',
        'I have never met any of them. There is no we.'
      ],
      aside: 'Comments are off. I am leaving the form on the page because taking it off feels like conceding something and I am not ready to concede it.' },

    { d: '2097 · 06 · 30', h: 'Things I have stopped explaining',
      p: ['A working list. I add to it when somebody younger looks at me blankly.'],
      aside: '— what a phone was actually for\n— why we photographed our food\n— what "going viral" felt like from the inside\n— why anyone would read the news twice in one day\n— what the word <span class="redact">friend</span> used to mean before it was a button\n— why we all agreed to be findable',
      after: ['The list used to be funny. I wrote the first four in about 2071 and read them back to a friend and we laughed for a long time.',
        'I do not think it is funny now, but I keep it, because striking it out would be a kind of lie about who I was in 2071.'] },

    { d: '2097 · 08 · 02', h: 'The heat',
      p: [
        'Forty-one days over thirty-eight degrees. The generator runs from four in the morning until nine, and then it is too hot for it and too hot for me, and we both stop.',
        'I write these in the dark, mostly, and post them at four with the fans.',
        'The reservoir is down eleven metres. You can see the old road now, the one that went to the village they moved in 2043. It comes out of the water, goes along for maybe two hundred metres, and goes back in.',
        'I have walked it. Obviously I have walked it. There is nothing there, and I have walked it four times.'
      ] },

    { d: '2097 · 09 · 14', h: 'Drafts',
      p: [
        'Found an old account of mine still standing. Not the posts — those went with the company — but the drafts folder, which apparently outlived the company, the country the company was in, and the format the drafts were saved in.',
        'Two hundred and six messages. Written in full, addressed, never sent.',
        'I read all of them in one night, which was a mistake, and I want to record what I noticed, which is this: they are the best things I have ever written. Every one of them. Not close.',
        'Because I was not performing. Because I had already decided nobody would read it. The moment I decided that, I got honest, and then I did not send it <i>because</i> it was honest.',
        'I have been doing this backwards my entire life and so, I suspect, did everyone.'
      ],
      aside: 'I sent one. To <span class="redact">nobody who is still at that address</span>. It bounced from four servers and the fourth one was a machine that wrote back to apologise, at length, kindly, and in my own style.' },

    { d: '2097 · 11 · 01', h: 'What I am actually doing',
      p: [
        'Let me be straight, since the readership can be relied upon not to mind.',
        'I am not documenting the end of anything. Nothing has ended. There is weather and there are people and there is a road and a jar and a good knife. It is not an ending. It is only quieter, and quiet is not the same as over, and I would like that on the record.',
        'What I am doing is leaving a note in a house I am going to leave.',
        'You do it even when you know the next person may not read English, may not come for years, may be a surveyor with a clipboard and no interest in you at all. You still write <i>the water is good, the back door sticks, I was here, I was fine.</i>',
        'That is the whole of it. That is what this has always been.'
      ] },

    { d: '2097 · 12 · 24', h: null, last: true,
      p: [
        'Short one.',
        'Traffic went to zero on the eleventh. Not low — zero. First time in twenty-six years. It stayed zero for nine days and I refreshed the log more times than I am going to write down here.',
        'It came back this morning. One request. Not a crawler: it read three entries, out of order, and it stopped in the middle of one, and it came back forty minutes later and finished it.',
        'A crawler does not stop in the middle. A crawler does not come back.',
        'So either something out there has learned to read slowly, or somebody is out there reading slowly, and I have decided which of those I am going to believe, and I am going to go on believing it, and I would ask you not to write to me and tell me which one you are.',
        'The water is good. The back door sticks. I was here. I was <span class="redact">fine</span>.'
      ] }
  ];

  IA.chambers = IA.chambers || {};
  IA.chambers.blog2097 = {
    cls: 'ch--2097',
    build: function (root) {
      var h = ['<div class="paper"><div class="blog-wrap">'];
      h.push('<div class="blog-hd">');
      h.push('<p class="blog-kicker">NHA-11/0001 · DEPTH 29.6 m · RECOVERED WHOLE · HANDLING CLASS I</p>');
      h.push('<h1 class="blog-title">the water is good,<br>the back door <em>sticks</em></h1>');
      h.push('<p class="blog-by">author unidentified · 11 entries · no comments · no outbound links after 2094</p>');
      h.push('<div class="blog-frame">EXHIBIT NOTE — Recovered from a domestic drive, upstairs room, four kilometres inland of the present coast. Displayed at original contrast. The lighting in this room is on a reader-linked circuit and will fall as you go down the page. This is intentional and was requested by the acquisitions committee. The lights come back when you leave.</div>');
      h.push('</div>');

      ENTRIES.forEach(function (e, i) {
        h.push('<article class="entry' + (e.last ? ' last' : '') + '" data-i="' + i + '">');
        h.push('<div class="entry-date">' + e.d + '</div>');
        if (e.h) h.push('<h2 class="entry-h">' + e.h + '</h2>');
        e.p.forEach(function (p) { h.push('<p>' + p + '</p>'); });
        if (e.aside) h.push('<div class="aside">' + e.aside + '</div>');
        (e.after || []).forEach(function (p) { h.push('<p>' + p + '</p>'); });
        h.push('</article>');
      });

      h.push('<div class="blog-end">');
      h.push('<b>END OF DISPLAYED MATERIAL.</b><br>');
      h.push('Eleven entries were recovered from this drive. Nine are shown. Two are withheld under Salvage Rule 9, which covers material addressed to a specific reader.');
      h.push('<div class="curator">CURATOR, 2126 — I have read the two withheld entries several hundred times and I no longer think Rule 9 is the reason we are withholding them. The reason is that they are dated after the author stopped, and they are addressed to whoever is standing where you are standing. The committee\'s position is that this is a coincidence of phrasing. I have signed the committee\'s position. My signature is on file and so is this note.</div>');
      h.push('</div>');
      h.push('</div><div class="blog-gauge"></div></div>');

      root.innerHTML = h.join('');

      var paper = root.querySelector('.paper');
      var entries = Array.prototype.slice.call(root.querySelectorAll('.entry'));
      var lastK = 0, enteredAt = Date.now(), revealed = 0;

      // reveal entries as they arrive
      var io = new IntersectionObserver(function (rows) {
        rows.forEach(function (row) {
          if (row.isIntersecting) {
            row.target.classList.add('seen');
            io.unobserve(row.target);
            IA.audio.tick(180 + Math.random() * 40, .2, 'sine', .018);
          }
        });
      }, { root: root, threshold: 0.22 });
      entries.forEach(function (e) { io.observe(e); });

      // reading drives the light
      function onScroll() {
        var max = root.scrollHeight - root.clientHeight;
        var k = max > 0 ? Math.min(1, root.scrollTop / max) : 0;
        k = Math.pow(k, 0.85);
        if (Math.abs(k - lastK) > 0.004) {
          root.querySelector('.ch--2097') ? null : null;
          paper.parentElement.style.setProperty('--k', k.toFixed(3));
          root.style.setProperty('--k', k.toFixed(3));
          lastK = k;
          IA.S.blogRead = Math.max(IA.S.blogRead, k);
          if (k > .55 && revealed < 1) { revealed = 1; IA.field.setDepth(.6); }
          if (k > .97) IA.emit('blogEnd');
        }
        IA.S.blogDwellMs = Date.now() - enteredAt;
      }
      root.addEventListener('scroll', onScroll, { passive: true });
      root.style.setProperty('--k', '0');
      onScroll();

      // the redactions come off if you drag across them
      var reds = Array.prototype.slice.call(root.querySelectorAll('.redact'));
      document.addEventListener('selectionchange', function onSel() {
        if (!document.body.contains(root)) { document.removeEventListener('selectionchange', onSel); return; }
        var sel = window.getSelection();
        if (!sel || sel.isCollapsed) return;
        reds.forEach(function (rd) {
          if (!rd.classList.contains('shown') && sel.containsNode && sel.containsNode(rd, true)) {
            rd.classList.add('shown');
            IA.audio.tick(660, .08, 'triangle', .03);
            IA.discover('redactions', 'words under the ink');
          }
        });
      });
    },
    leave: function () { IA.field.setDepth(Math.min(1, IA.S.deepest / IA.shaft.TOTAL)); }
  };
})(window.IA);
