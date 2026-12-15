import { dashaAt, satFromMoon, jupFromMoon, YEAR_MS } from './chart.js';

const NAT = [0.5, 1, 0, 1, 2, 1.5, -0.5, -0.5, -0.5];
const GOOD = { career: [10, 6, 11, 2, 1], finance: [2, 11, 9, 5], relation: [7, 4, 2, 5], health: [1, 5, 9], studies: [4, 5, 9], family: [4, 2, 9] };
const BAD = [6, 8, 12];
const W = { // [jupiter weight, saturn weight]
  career: [0.6, 1], finance: [1, 0.6], relation: [1, 0.5], health: [0.5, 1], studies: [1, 0.5], family: [0.8, 0.6],
};
function pScore(c, i, area) {
  const p = c.P[i];
  const hits = [...p.lords, p.house];
  let r = 0;
  hits.forEach((h) => { if (GOOD[area].includes(h)) r += 0.5; if (BAD.includes(h) && area !== 'career') r -= 0.5; if ((h === 8 || h === 12) && area === 'career') r -= 0.5; });
  r = Math.max(-1, Math.min(1, r));
  const nat = i === 1 && !c.waxing ? 0.5 : NAT[i];
  return nat + 0.5 * p.str + 1.2 * r;
}

export function forecastYear(c, year) {
  const a = Date.UTC(year, 0, 1) - c.tz * 3600000, b = Date.UTC(year + 1, 0, 1) - c.tz * 3600000, mid = (a + b) / 2;
  const periods = [];
  c.tl.mds.forEach((md) => md.ads.forEach((ad) => {
    const s = Math.max(a, ad.start), e = Math.min(b, ad.end);
    if (e > s) periods.push({ md: md.lord, ad: ad.lord, from: s, to: e, len: e - s });
  }));
  periods.sort((x, y) => x.from - y.from);
  if (!periods.length) { const md = c.tl.mds[c.tl.mds.length - 1], ad = md.ads[md.ads.length - 1]; periods.push({ md: md.lord, ad: ad.lord, from: a, to: b, len: b - a }); }
  const dom = periods.reduce((m, p) => (p.len > m.len ? p : m), periods[0]);
  const jup = jupFromMoon(c, mid), sat = satFromMoon(c, mid);
  const tJ = [2, 5, 7, 9, 11].includes(jup) ? 1 : [6, 8, 12].includes(jup) ? -0.8 : -0.3;
  const tS = [3, 6, 11].includes(sat) ? 0.7 : [12, 1, 2].includes(sat) ? -1 : [4, 8].includes(sat) ? -0.8 : 0;
  const age = Math.floor((mid - c.birthMs) / YEAR_MS);
  const areas = age < 18 ? ['studies', 'family', 'health'] : ['career', 'finance', 'relation', 'health'];
  const levels = {};
  areas.forEach((ar) => {
    const s = 0.6 * pScore(c, dom.md, ar) + 0.4 * pScore(c, dom.ad, ar) + tJ * W[ar][0] + tS * W[ar][1];
    levels[ar] = s >= 1.5 ? 2 : s >= 0.2 ? 1 : 0;
  });
  const avg = areas.reduce((s, k) => s + levels[k], 0) / areas.length;
  return { year, age, periods, dom, jup, sat, levels, areas, stars: 1 + Math.round(avg * 2), child: age < 18 };
}
