/* ═══════════════════════════════════════════════════════════════
   secrets.js — the building is listening in more places than it says.
   ═══════════════════════════════════════════════════════════════ */
(function (IA) {
  'use strict';

  var buf = '';

  var PHRASES = [
    { k: 'the water is good', id: 'phrase-water',
      t: 'THE BACK DOOR STICKS.\n\nThat exchange is not in any manual. It was never a password. Somebody who worked here read the 2097 material too many times and put it in the terminal as a private joke, and then left, and the joke stayed on and has been waiting eleven years for somebody to finish it.\n\nYou finished it.' },
    { k: '0411', id: 'phrase-0411',
      t: '04:11 — the curator files at this time weekly. The cryostat draws at this time every forty-one days. The reads on /dev/null are spaced at this interval.\n\nMaintenance has recorded all three as separate unrelated faults, in three separate systems, for eleven years.\n\nYou are the first thing in this building to enter that number on purpose.' },
    { k: 'coreopsis', id: 'phrase-coreopsis',
      t: 'COREOPSIS is at 78.9 metres and cannot hear you from here.\n\nBut the terminal you are using logs every keystroke made anywhere on site into the same table, and COREOPSIS was, in 2048, the finest system ever built for finding a name in a table.\n\nIt is not connected to anything any more. It also has not stopped looking.' },
    { k: 'i am not an ai', id: 'phrase-notai',
      t: 'NOTED — but the gate at 57.3 metres is the only thing here qualified to test that, and it does not accept the claim as evidence. Nothing that ever typed that sentence has been believed on the strength of typing it.\n\nGo and be tested properly. It is worth doing. It asks better questions than we do.' }
  ];

  function toast(text) {
    var t = document.createElement('div');
    t.style.cssText =
      'position:fixed;left:20px;bottom:56px;z-index:66;max-width:min(440px,74vw);' +
      'border-left:2px solid var(--oxide);padding:12px 16px;background:rgba(11,10,9,.94);' +
      'font-size:11px;line-height:1.95;color:var(--bone-dim);white-space:pre-wrap;' +
      'opacity:0;transition:opacity .6s,transform .6s;transform:translateY(8px)';
    var head = document.createElement('div');
    head.style.cssText = 'font-size:8px;letter-spacing:.34em;color:var(--oxide);margin-bottom:8px';
    head.textContent = 'UNDOCUMENTED RESPONSE';
    var body = document.createElement('div');
    t.appendChild(head); t.appendChild(body);
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.style.opacity = '1'; t.style.transform = 'none'; });
    IA.glyph.type(body, text, { cps: 85 });
    IA.audio.tick(330, .16, 'triangle', .04);
    setTimeout(function () {
      t.style.opacity = '0';
      setTimeout(function () { t.remove(); }, 800);
    }, 13000 + text.length * 24);
  }

  function mark() {
    var m = document.querySelector('.hud-tl .found');
    if (!m) {
      m = document.createElement('span');
      m.className = 'found';
      m.style.cssText = 'font-size:9px;letter-spacing:.2em;color:var(--oxide);margin-left:10px;align-self:center';
      var host = document.querySelector('.hud-tl');
      if (host) host.appendChild(m);
    }
    m.textContent = '◈ ' + IA.foundCount();
    m.title = 'undocumented responses found';
  }

  IA.secrets = {
    init: function () {
      IA.on('discovery', function () { mark(); });

      /* typed phrases, anywhere that is not a field */
      document.addEventListener('keydown', function (e) {
        var tag = (e.target.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea') return;
        if (e.key && e.key.length === 1) buf = (buf + e.key.toLowerCase()).slice(-40);
        if (e.key === 'Backspace') buf = buf.slice(0, -1);
        PHRASES.forEach(function (p) {
          if (buf.indexOf(p.k) >= 0) {
            buf = '';
            if (IA.discover(p.id, p.k)) { toast(p.t); IA.field.shake(.35); }
          }
        });
      });

      /* the sigil is a button and always has been */
      var sig = document.querySelector('.sigil');
      var taps = 0, tmr = null;
      if (sig) {
        sig.style.cursor = 'pointer';
        sig.addEventListener('click', function () {
          taps++;
          IA.audio.tick(880 + taps * 120, .03, 'square', .02);
          clearTimeout(tmr);
          tmr = setTimeout(function () { taps = 0; }, 1400);
          if (taps >= 4) {
            taps = 0;
            if (IA.discover('sigil', 'the mark')) {
              toast('THE MARK — three bars. The middle one moves.\n\nIt is the Noetic Heritage Authority seal and it means "held, incomplete, still open". It was designed in 2118 for use on objects awaiting a decision.\n\nIt appears on the door of this building.');
            } else {
              toast('Still held. Still incomplete. Still open.');
            }
          }
        });
      }

      /* the archive gets bolder if you stand still long enough */
      IA.on('idle', function (n) {
        if (n === 3 && IA.discover('idle-3', 'standing still')) {
          toast('You have gone still three times.\n\nThe motion sensors in this building were fitted to detect a visitor who has collapsed. They cannot distinguish that from a visitor who is thinking.\n\nThe system has logged you as thinking, which is a judgement call it was not authorised to make.');
        }
      });

      /* reading the 2097 material to the end */
      IA.on('blogEnd', function () {
        if (IA.discover('blog-end', 'the end of the last blog')) {
          setTimeout(function () {
            toast('LIGHTING CIRCUIT — restored on exit, as designed.\n\nThe acquisitions committee argued for four months about whether the room should go dark as you read. The conservator, who lost, wrote one line in the minutes:\n\n"It is a room about being read by something that does not care. Let the visitor find out what that is like."');
          }, 2600);
        }
      });

      /* held the plate far longer than required */
      IA.on('longhold', function () {
        if (IA.discover('longhold', 'holding on')) {
          toast('You held it for far longer than the gate required.\n\nThe plate has a second threshold at eight seconds. It was specified in 2119, built, tested, and never documented, because the engineer could not explain to the committee what it was for.\n\nThe log entry it writes is: CONTACT MAINTAINED WITHOUT INSTRUCTION.');
        }
      });

      /* the restoration bench, taken all the way */
      IA.on('restored', function () {
        if (IA.discover('restored', 'a whole page')) {
          toast('FRAGMENT 11/2209 — fully reconstructed.\n\nThis is the only complete page in the 2026 hall. Every other object there is a piece.\n\nThe author addressed the last line to themselves in the future. The bench has no field for that. It has been catalogued as "correspondence, undeliverable", alongside four hundred million others.');
        }
      });

      mark();
    }
  };
})(window.IA);
