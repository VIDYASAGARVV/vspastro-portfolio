import { SIGN_LORD, YONI, GANA, NADI, planetRel, detectDoshas } from './chart.js';
import { getPack } from '../i18n/index.js';

const VARNA = [1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0]; // 0 Brahmin 1 Kshatriya 2 Vaishya 3 Shudra
const VARNA_RANK = [4, 3, 2, 1];
const VASHYA_MAT = [[2, 1, 1, 0.5, 1], [1, 2, 1.5, 0, 1], [1, 1.5, 2, 1, 1], [0, 0, 0, 2, 0], [1, 1, 1, 0, 2]]; // rows = groom, cols = bride
const YONI_MAT = [
  [4, 2, 2, 3, 2, 2, 2, 1, 0, 1, 3, 3, 2, 1], [2, 4, 3, 3, 2, 2, 2, 2, 3, 1, 2, 3, 2, 0], [2, 3, 4, 2, 1, 2, 1, 3, 3, 1, 2, 0, 3, 1],
  [3, 3, 2, 4, 2, 1, 1, 1, 1, 2, 2, 2, 0, 2], [2, 2, 1, 2, 4, 2, 1, 2, 2, 1, 0, 2, 1, 1], [2, 2, 2, 1, 2, 4, 0, 2, 2, 1, 3, 3, 2, 1],
  [2, 2, 1, 1, 1, 0, 4, 2, 2, 2, 2, 2, 1, 2], [1, 2, 3, 1, 2, 2, 2, 4, 3, 0, 3, 2, 2, 1], [0, 3, 3, 1, 2, 2, 2, 3, 4, 1, 2, 2, 2, 1],
  [1, 1, 1, 2, 1, 1, 2, 0, 1, 4, 1, 1, 2, 1], [3, 2, 2, 2, 0, 3, 2, 3, 2, 1, 4, 2, 2, 1], [3, 3, 0, 2, 2, 3, 2, 2, 2, 1, 2, 4, 3, 2],
  [2, 2, 3, 0, 1, 2, 1, 2, 2, 2, 2, 3, 4, 2], [1, 0, 1, 2, 1, 1, 2, 1, 1, 1, 1, 2, 2, 4],
];
const GANA_MAT = [[6, 6, 1], [5, 6, 0], [1, 0, 6]]; // [groom][bride]
const RAJJU = [0, 1, 2, 3, 4, 0, 2, 1, 0, 0, 1, 2, 3, 4, 3, 2, 1, 0, 0, 1, 2, 3, 4, 3, 2, 1, 0]; // 0 Pada 1 Kati 2 Nabhi 3 Kantha 4 Siro
const VEDHA = [[0, 17], [1, 16], [2, 15], [3, 14], [5, 21], [6, 20], [7, 19], [8, 18], [9, 26], [10, 25], [11, 24], [12, 23], [4, 13], [4, 22], [13, 22]];

export const rasiOf = (nak, pada) => Math.floor((nak * 4 + pada - 1) / 9);
export const profileFromStar = (name, nak, pada, chart = null) => {
  const rasi = rasiOf(nak, pada), idx = (nak * 4 + pada - 1) % 9, deg = idx * (30 / 9) + 30 / 18;
  const vashya = rasi === 8 ? (deg < 15 ? 1 : 0) : rasi === 9 ? (deg < 15 ? 0 : 2) : [0, 0, 1, 2, 3, 1, 1, 4, 0, 0, 1, 2][rasi];
  return { name, nak, pada, rasi, lord: SIGN_LORD[rasi], varna: VARNA[rasi], vashya, yoni: YONI[nak], gana: GANA[nak], nadi: NADI[nak], rajju: RAJJU[nak], chart };
};
export const profileFromChart = (c) => profileFromStar(c.name, c.moon.nak, c.moon.pada, c);

// ---- name -> candidate (nakshatra, pada) from the first syllable ----
const normTe = { '\u0C43': '\u0C40', '\u0C3F': '\u0C40', '\u0C41': '\u0C42', '\u0C46': '\u0C47', '\u0C4A': '\u0C4B' };
const normHi = { '\u0943': '\u0940', '\u093F': '\u0940', '\u0941': '\u0942' };
const VOW = { te: { '\u0C07': '\u0C08', '\u0C09': '\u0C0A', '\u0C0E': '\u0C0F', '\u0C12': '\u0C13' }, hi: { '\u0907': '\u0908', '\u0909': '\u090A' } };
function entries(script) {
  const syl = getPack(script).syl, out = [];
  syl.forEach((row, nak) => row.forEach((s, i) => out.push({ s: script === 'en' ? s.toLowerCase() : s, raw: s, nak, pada: i + 1 })));
  return out;
}
export function nameToStar(name) {
  const n = (name || '').trim();
  if (!n) return [];
  let script = /[\u0C00-\u0C7F]/.test(n[0]) ? 'te' : /[\u0900-\u097F]/.test(n[0]) ? 'hi' : 'en';
  const E = entries(script);
  const uniq = (a) => a.filter((x, i) => a.findIndex((y) => y.nak === x.nak && y.pada === x.pada) === i).map((x) => ({ nak: x.nak, pada: x.pada, syl: x.raw }));
  if (script === 'en') {
    let low = n.toLowerCase().replace(/[^a-z]/g, '').replace(/aa/g, 'a').replace(/ee/g, 'i').replace(/oo/g, 'u');
    if (!low) return [];
    for (let len = 4; len >= 1; len--) { const m = E.filter((e) => e.s.length === len && low.startsWith(e.s)); if (m.length) return uniq(m); }
    const mm = low.match(/^(chh|ch|sh|th|kh|gh|bh|dh|ph|jh|ng|[bcdfghjklmnpqrstvwxyz])[bcdfghjklmnpqrstvwxyz]*([aeiou])/);
    if (mm) { const s = mm[1] + mm[2]; const m = E.filter((e) => e.s === s); if (m.length) return uniq(m); }
    return [];
  }
  const cons = script === 'te' ? /[\u0C15-\u0C39]/ : /[\u0915-\u0939]/;
  const virama = script === 'te' ? '\u0C4D' : '\u094D', aa = script === 'te' ? '\u0C3E' : '\u093E';
  const signs = script === 'te' ? /[\u0C3E-\u0C4C]/ : /[\u093E-\u094C]/;
  const norm = script === 'te' ? normTe : normHi;
  const chars = [...n]; let forms = [];
  if (cons.test(chars[0])) {
    const c0 = chars[0]; let i = 1;
    while (chars[i] === virama && chars[i + 1] && cons.test(chars[i + 1])) i += 2;
    let sign = chars[i] && signs.test(chars[i]) ? chars[i] : aa;
    sign = norm[sign] || sign;
    forms = [c0 + sign, c0, c0 + aa];
  } else { const v = VOW[script][chars[0]] || chars[0]; forms = [v]; }
  for (const f of forms) { const m = E.filter((e) => e.s === f); if (m.length) return uniq(m); }
  return [];
}

const grahaMaitri = (a, b) => {
  if (a === b) return 5;
  const x = planetRel(a, b), y = planetRel(b, a), k = [x, y].sort().join('');
  return { ff: 5, fn: 4, nn: 3, ef: 1, en: 0.5, ee: 0 }[k];
};
const bhakootBad = (d) => [2, 12, 5, 9, 6, 8].includes(d);

export function compute(boy, girl) {
  const cnt = (from, to) => ((to - from + 27) % 27) + 1;
  const gb = cnt(girl.nak, boy.nak), bg = cnt(boy.nak, girl.nak);
  const taraOk = (c) => ![3, 5, 7].includes(c % 9);
  const koota = [
    { id: 'varna', max: 1, score: VARNA_RANK[boy.varna] >= VARNA_RANK[girl.varna] ? 1 : 0, b: boy.varna, g: girl.varna },
    { id: 'vashya', max: 2, score: VASHYA_MAT[boy.vashya][girl.vashya], b: boy.vashya, g: girl.vashya },
    { id: 'tara', max: 3, score: (taraOk(gb) ? 1.5 : 0) + (taraOk(bg) ? 1.5 : 0), b: boy.nak, g: girl.nak },
    { id: 'yoni', max: 4, score: YONI_MAT[boy.yoni][girl.yoni], b: boy.yoni, g: girl.yoni },
    { id: 'maitri', max: 5, score: grahaMaitri(boy.lord, girl.lord), b: boy.lord, g: girl.lord },
    { id: 'gana', max: 6, score: GANA_MAT[boy.gana][girl.gana], b: boy.gana, g: girl.gana },
    { id: 'bhakoot', max: 7, score: bhakootBad(((boy.rasi - girl.rasi + 12) % 12) + 1) ? 0 : 7, b: boy.rasi, g: girl.rasi },
    { id: 'nadi', max: 8, score: boy.nadi === girl.nadi ? 0 : 8, b: boy.nadi, g: girl.nadi },
  ];
  const total = koota.reduce((s, k) => s + k.score, 0);
  // dosha cancellations
  const d = ((girl.rasi - boy.rasi + 12) % 12) + 1;
  const lordsFriend = boy.lord === girl.lord || (planetRel(boy.lord, girl.lord) === 'f' && planetRel(girl.lord, boy.lord) === 'f');
  const nadiDosha = boy.nadi === girl.nadi;
  const nadiCancel = nadiDosha ? [boy.rasi === girl.rasi && boy.nak !== girl.nak ? 0 : null, boy.nak === girl.nak && boy.pada !== girl.pada ? 1 : null].filter((x) => x !== null) : [];
  const bhDosha = bhakootBad(d), bhPos = [2, 12].includes(d) ? 0 : [5, 9].includes(d) ? 1 : 2;
  const bhCancel = bhDosha && lordsFriend ? (boy.lord === girl.lord ? 0 : 1) : null;
  const ganaDosha = GANA_MAT[boy.gana][girl.gana] <= 1;
  const adjusted = Math.min(36, total + (bhDosha && bhCancel !== null ? 7 : 0) + (nadiDosha && nadiCancel.length ? 8 : 0));
  // 10 poruthams (South Indian)
  const dina = gb % 9;
  const gg = girl.gana, bb = boy.gana;
  const ganaP = gg === bb || (gg === 0 && bb === 1) || (gg === 1 && bb === 0) ? 'good' : 'bad';
  const ys = YONI_MAT[boy.yoni][girl.yoni], rs = grahaMaitri(boy.lord, girl.lord), vs = VASHYA_MAT[boy.vashya][girl.vashya];
  const vedha = VEDHA.some(([a, b]) => (boy.nak === a && girl.nak === b) || (boy.nak === b && girl.nak === a));
  const rd = d; // count girl rasi -> boy rasi
  const por = [
    { id: 'dina', r: [2, 4, 6, 8, 0].includes(dina) ? 'good' : 'bad' },
    { id: 'gana', r: ganaP },
    { id: 'mahendra', r: [4, 7, 10, 13, 16, 19, 22, 25].includes(gb) ? 'good' : 'bad' },
    { id: 'stree', r: gb >= 14 ? 'good' : gb >= 8 ? 'avg' : 'bad' },
    { id: 'yoni', r: ys >= 3 ? 'good' : ys === 2 ? 'avg' : 'bad' },
    { id: 'rasi', r: [1, 3, 4, 7, 10, 11].includes(rd) ? 'good' : [5, 9].includes(rd) ? 'avg' : 'bad' },
    { id: 'rasyadhipati', r: rs >= 4 ? 'good' : rs === 3 ? 'avg' : 'bad' },
    { id: 'vasya', r: vs >= 1.5 ? 'good' : vs === 1 ? 'avg' : 'bad' },
    { id: 'rajju', r: boy.rajju !== girl.rajju ? 'good' : 'bad' },
    { id: 'vedha', r: vedha ? 'bad' : 'good' },
  ];
  const porScore = por.reduce((s, x) => s + (x.r === 'good' ? 1 : x.r === 'avg' ? 0.5 : 0), 0);
  // Mangal (only with charts)
  let mangal = null;
  if (boy.chart && girl.chart) {
    const mb = detectDoshas(boy.chart).mangal, mg = detectDoshas(girl.chart).mangal;
    const bl = mb.present && mb.level > 0 ? mb.level : 0, gl = mg.present && mg.level > 0 ? mg.level : 0;
    mangal = { bl, gl, bc: mb.cancel, gc: mg.cancel, status: bl && gl ? 'both' : !bl && !gl ? 'none' : (bl ? mb.cancel.length : mg.cancel.length) ? 'mitigated' : 'one', who: bl && !gl ? 'boy' : gl && !bl ? 'girl' : null };
  }
  // overall
  const major = por.find((x) => x.id === 'rajju').r === 'bad' || por.find((x) => x.id === 'vedha').r === 'bad';
  let level = adjusted >= 33 ? 3 : adjusted >= 25 ? 2 : adjusted >= 18 ? 1 : 0;
  if (porScore < 5) level = Math.max(0, level - 1);
  if (major) level = Math.min(level, 1);
  if (nadiDosha && !nadiCancel.length) level = Math.max(0, level - 1);
  if (mangal && mangal.status === 'one') level = Math.max(0, level - 1);
  return { boy, girl, koota, total, adjusted, por, porScore, gb, bg, d, nadiDosha, nadiCancel, bhDosha, bhPos, bhCancel, ganaDosha, mangal, major, level, rajju: [boy.rajju, girl.rajju], vedha };
}
