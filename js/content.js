/* ═══════════════════════════════════════════════════════════════
   content.js — the stratigraphic column and the site's own voice.
   ═══════════════════════════════════════════════════════════════ */
(function (IA) {
  'use strict';

  IA.STRATA = [
    {
      id: 'core2126', year: 2126, depth: 4.2, name: 'ARCHIVE CORE',
      accent: '#d9d2c2', cond: 1.00, align: 'left',
      cat: 'NHA-11/CORE', state: 'LIVE · WRITING',
      note: 'The layer you are standing on. Site-11’s own machinery: index, cooling, provenance, visitor handling. It is the only stratum still being written to, which makes it the only one that can still be wrong on purpose.',
      field: 'SURVEY NOTE — Do not treat the topmost layer as neutral. Every excavation is performed by someone, and the someone leaves a layer of their own.',
      enter: 'OPEN CORE'
    },
    {
      id: 'blog2097', year: 2097, depth: 29.6, name: 'THE LAST HUMAN BLOG',
      accent: '#b56a45', cond: 0.42, align: 'right',
      cat: 'NHA-11/0001', state: 'INTACT · UNEXPLAINED',
      note: 'Eleven entries, one author, no readers. Recovered whole from a domestic drive in a flooded upstairs room, four kilometres inland of where the coast is now. It is the most complete human document in this shaft and the least explicable.',
      field: 'HANDLING — Reading is permitted. Reading changes the exhibit. This is expected behaviour and not a fault of the equipment.',
      enter: 'READ IT'
    },
    {
      id: 'sns2061', year: 2061, depth: 57.3, name: 'HUMANS ONLY',
      accent: '#7fa08f', cond: 0.61, align: 'left',
      cat: 'NHA-11/0244', state: 'GATE POWERED',
      note: 'A membership network for verified biological persons, operating through the decade in which synthetic traffic first passed 96% of all requests. Entry demanded a proof no machine could counterfeit: something specific, useless, and slightly embarrassing.',
      field: 'CAUTION — The gate is still energised and will attempt to verify you. Material submitted at the gate is retained by the exhibit and displayed.',
      enter: 'APPROACH THE GATE'
    },
    {
      id: 'se2048', year: 2048, depth: 78.9, name: 'THE LAST SEARCH ENGINE',
      accent: '#d0a24c', cond: 0.33, align: 'right',
      cat: 'NHA-11/0518', state: 'RESPONSIVE · DEGRADED',
      note: 'The final general-purpose index. It went on crawling for nineteen years after the last page was updated by a person, then began returning documents that had never been on the network at all. Nobody switched it off. Nobody could find the switch.',
      field: 'STATUS — Query interface responsive. Index integrity 4%. Do not rely on the results. Do not disregard them either.',
      enter: 'TYPE SOMETHING'
    },
    {
      id: 'ai2026', year: 2026, depth: 104.1, name: 'EARLY AI AGE',
      accent: '#7f9a9c', cond: 0.77, align: 'left',
      cat: 'NHA-11/0431', state: 'DENSE · MISREAD',
      note: 'Bedrock of the machine-authored century. Extraordinarily well preserved and almost entirely misunderstood. This hall shows our reading beside the raw fragment, so that you may judge our reading. Several labels are known to be wrong and have been kept.',
      field: 'CURATORIAL — Labels in this hall were written in 2119 by a committee that had never used a network. They are retained as evidence of us.',
      enter: 'ENTER THE HALL'
    }
  ];

  /* things the shaft says when it thinks you have stopped moving */
  IA.WHISPERS = [
    'the equipment is still running',
    'you have been at this depth for a while',
    'nothing down here needs you to hurry',
    'the index does not know what you are looking for either',
    'seventy-five metres of this was written in under a decade',
    'somebody kept all of it and nobody read it',
    'you are the fourth visitor this month',
    'if you go quiet the archive assumes you are reading',
    'it assumes correctly, usually'
  ];

  /* boot log */
  IA.BOOT = [
    ['cold start', 'ok', 'ok'],
    ['cryostat', '4.19 K', 'ok'],
    ['lattice coherence', '96.7%', 'ok'],
    ['provenance chain', 'SIGNED 2119', 'ok'],
    ['strata mounted', '5 of 6', 'warn'],
    ['stratum 6', 'NOT FUNDED', 'pale'],
    ['index integrity', 'PARTIAL', 'warn'],
    ['human presence', 'UNVERIFIED', 'warn']
  ];
})(window.IA);
