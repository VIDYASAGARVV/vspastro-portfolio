import { siderealPositions, jdFromMs, norm } from './ephemeris.js';

// Gochar (transit) favourable houses counted from the Moon sign. Planet index: 0 Sun 2 Mars 3 Mercury 4 Jupiter 5 Venus 6 Saturn 7 Rahu
const FAV = { 0: [3, 6, 10, 11], 2: [3, 6, 11], 3: [2, 4, 6, 8, 10, 11], 4: [2, 5, 7, 9, 11], 5: [1, 2, 3, 4, 5, 8, 9, 11, 12], 6: [3, 6, 11], 7: [3, 6, 11] };
const AREA = {
  career: { 0: 1.5, 6: 2, 2: 1, 4: 1, 3: 1 },
  money: { 4: 2, 5: 1.5, 3: 1, 6: 1, 7: 0.5 },
  love: { 5: 2, 4: 1.5, 2: 1, 7: 0.5, 0: 0.5 },
  health: { 0: 1, 2: 1.5, 6: 1.5, 7: 1, 4: 0.5 },
};
const PL = [0, 2, 3, 4, 5, 6, 7];
const DAY = 86400000, IST = 5.5 * 3600000;

export const istDate = (ms) => { const d = new Date(ms + IST); return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}`; };
export function weekRange(offset = 0, now = Date.now()) {
  const t = new Date(now + IST), dow = (t.getUTCDay() + 6) % 7; // Monday = 0
  const start = Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate() - dow + offset * 7) - IST;
  return { start, end: start + 7 * DAY - 1 };
}
export function monthRange(offset = 0, now = Date.now()) {
  const t = new Date(now + IST);
  const start = Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + offset, 1) - IST;
  const end = Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + offset + 1, 1) - IST - 1;
  return { start, end };
}

export function rashiForecast(range) {
  const samples = [];
  for (let t = range.start + 12 * 3600000; t <= range.end; t += DAY) samples.push({ t, p: siderealPositions(jdFromMs(t)).lon });
  const n = samples.length;
  const signs = [];
  for (let s = 0; s < 12; s++) {
    const frac = {}, houseMid = {};
    PL.forEach((p) => {
      let fav = 0;
      samples.forEach((x) => { const h = ((Math.floor(x.p[p] / 30) - s + 12) % 12) + 1; if (FAV[p].includes(h)) fav++; });
      frac[p] = fav / n;
      houseMid[p] = ((Math.floor(samples[Math.floor(n / 2)].p[p] / 30) - s + 12) % 12) + 1;
    });
    const val = {};
    Object.keys(AREA).forEach((a) => {
      let sum = 0, w = 0;
      Object.entries(AREA[a]).forEach(([p, wt]) => { sum += wt * (2 * frac[p] - 1); w += wt; });
      val[a] = sum / w;
    });
    const lv = (v) => (v >= 0.25 ? 2 : v >= -0.2 ? 1 : 0);
    const levels = {}; Object.keys(val).forEach((a) => { levels[a] = lv(val[a]); });
    const avg = Object.values(val).reduce((x, y) => x + y, 0) / 4;
    const weights = { 4: 3, 6: 3, 2: 2, 5: 1.5, 0: 1, 3: 0.5, 7: 1.5 };
    const hi = PL.map((p) => ({ p, h: houseMid[p], good: frac[p] >= 0.5, score: weights[p] * Math.abs(2 * frac[p] - 1) })).sort((a, b) => b.score - a.score).slice(0, 3);
    signs.push({ sign: s, levels, overall: lv(avg), stars: Math.max(1, Math.min(5, 1 + Math.round((avg + 1) * 2))), highlights: hi });
  }
  const events = [];
  for (let i = 1; i < n; i++) {
    const a = samples[i - 1], b = samples[i];
    [0, 2, 3, 4, 5, 6].forEach((p) => { const sa = Math.floor(a.p[p] / 30), sb = Math.floor(b.p[p] / 30); if (sa !== sb) events.push({ type: 'ingress', p, sign: sb, ms: b.t }); });
    const ea = norm(a.p[1] - a.p[0]), eb = norm(b.p[1] - b.p[0]);
    if (ea > 300 && eb < 60) events.push({ type: 'new', ms: b.t });
    if (ea < 180 && eb >= 180) events.push({ type: 'full', ms: b.t });
  }
  return { range, signs, events: events.sort((x, y) => x.ms - y.ms) };
}
