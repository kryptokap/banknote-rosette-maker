/* Banknote Rosette Maker. MIT License, KryptoKap (https://kryptokap.com/).
   Turns a word into the kind of woven line pattern printed on paper money. */
(function (root) {
  'use strict';

  // The same word always gives the same number, so it always gives the same pattern.
  function seedOf(word) {
    let h = 2166136261;
    for (const ch of String(word).trim().toLowerCase()) {
      h ^= ch.codePointAt(0);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  // Small repeatable random number maker (mulberry32).
  function dice(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const clamp = (n, lo, hi, d) => (Number.isFinite(+n) ? Math.min(hi, Math.max(lo, +n)) : d);

  // One ring: a wavy circle drawn many times, turned a little each time.
  // That small turn is what weaves the lines together.
  function ring(mid, inner, outer, petals, strands, twist, points) {
    const base = (inner + outer) / 2, wave = (outer - inner) / 2, out = [];
    for (let s = 0; s < strands; s++) {
      const shift = (s / strands) * Math.PI * 2;
      let d = '';
      for (let i = 0; i < points; i++) {
        const a = (i / points) * Math.PI * 2;
        const r = base + wave * Math.sin(petals * a + shift) * (0.72 + 0.28 * Math.cos(petals * twist * a - shift));
        d += (i ? 'L' : 'M') + (mid + r * Math.cos(a)).toFixed(1) + ' ' + (mid + r * Math.sin(a)).toFixed(1);
      }
      out.push(d + 'Z');
    }
    return out;
  }

  function rosette(word, options) {
    const o = options || {};
    const rnd = dice(seedOf(word));
    const size = clamp(o.size, 64, 4000, 600);
    const rings = Math.round(clamp(o.rings, 1, 6, 4));
    const strands = Math.round(clamp(o.strands, 2, 24, 10));
    const points = Math.round(clamp(o.points, 120, 1440, 540));
    const hex = (c, d) => (/^#[0-9a-f]{6}$/i.test(c || '') ? c : d);
    const inks = [hex(o.ink, '#1f9e70'), hex(o.ink2, '#b8901a')];
    if (rnd() < 0.5) inks.reverse();
    const mid = 300, edge = 288;
    let body = '';
    for (let k = 0; k < rings; k++) {
      const outer = edge * (1 - k / (rings + 0.6)) * (k ? 0.86 + rnd() * 0.16 : 1);
      const inner = Math.max(10, outer - (edge / rings) * (0.7 + rnd() * 2.1));
      // A few wide petals or many narrow ones: this changes the look the most.
      const petals = rnd() < 0.5 ? 3 + Math.floor(rnd() * 6) : 9 + Math.floor(rnd() * 16);
      const twist = 1 + Math.floor(rnd() * 3);
      const paths = ring(mid, inner, outer, petals, strands, twist, points);
      body += '<g stroke="' + inks[k % 2] + '">' + paths.map(d => '<path d="' + d + '"/>').join('') + '</g>';
    }
    const back = hex(o.paper, '') ? '<rect width="600" height="600" fill="' + o.paper + '"/>' : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size +
      '" viewBox="0 0 600 600">' + back + '<g fill="none" stroke-width="' + clamp(o.line, 0.2, 4, 0.8) + '">' + body + '</g></svg>';
  }

  const api = { rosette, seedOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Rosette = api;
})(typeof self !== 'undefined' ? self : this);
