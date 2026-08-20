/* ═══════════════════════════════════════════════════════════════
   state.js — the archive is taking notes.
   Everything the visitor does is recorded here, in memory only,
   and read back to them at the bottom of the shaft.
   Nothing leaves the browser. There is no network call in this site.
   ═══════════════════════════════════════════════════════════════ */
window.IA = window.IA || {};

(function (IA) {
  'use strict';

  var t0 = Date.now();

  function sid() {
    var a = '0123456789ABCDEF', s = '';
    for (var i = 0; i < 6; i++) s += a[(Math.random() * 16) | 0];
    return 'VIS-' + s;
  }

  var S = {
    session: sid(),
    born: t0,
    holdMs: 0,            // how long they held the plate
    scrollMetres: 0,      // total travel, not net depth
    deepest: 0,
    visited: {},          // stratum id -> visits
    queries: [],          // 2048
    memories: [],         // 2061  {q,a,ms,keys,pauses}
    blogRead: 0,          // 0..1
    blogDwellMs: 0,
    clicks: 0,
    keys: 0,
    idleEvents: 0,
    hovers: 0,
    found: {},            // hidden things
    coreOpened: [],
    inverted: false,
    soundOn: false,
    anomalies: 0
  };

  IA.S = S;

  IA.elapsed = function () { return Date.now() - S.born; };

  IA.clock = function (ms) {
    ms = ms == null ? IA.elapsed() : ms;
    var s = Math.floor(ms / 1000);
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    return (h ? h + 'h ' : '') + (m ? m + 'm ' : '') + (s % 60) + 's';
  };

  IA.note = function (k, v) {
    if (typeof S[k] === 'number') S[k] += (v == null ? 1 : v);
    else S[k] = v;
  };

  IA.discover = function (id, label) {
    if (S.found[id]) return false;
    S.found[id] = { at: IA.elapsed(), label: label || id };
    S.anomalies++;
    IA.emit('discovery', id);
    return true;
  };

  IA.foundCount = function () { return Object.keys(S.found).length; };

  /* tiny event bus */
  var subs = {};
  IA.on = function (n, fn) { (subs[n] = subs[n] || []).push(fn); };
  IA.emit = function (n, d) { (subs[n] || []).forEach(function (f) { try { f(d); } catch (e) {} }); };

  /* deterministic pseudo-random from a string — same query, same ruin */
  IA.hash = function (str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  };
  IA.rng = function (seed) {
    var s = seed >>> 0 || 1;
    return function () {
      s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  };
  IA.pick = function (arr, r) { return arr[Math.floor(r() * arr.length) % arr.length]; };

  IA.motionOff = function () {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };
})(window.IA);
