import { jdFromParts, jdFromMs, msFromJd, siderealPositions, ascendant, norm, sunTimes } from './ephemeris.js';

// planet index: 0 Sun 1 Moon 2 Mars 3 Mercury 4 Jupiter 5 Venus 6 Saturn 7 Rahu 8 Ketu
export const SIGN_LORD = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4];
const EXALT = [0, 1, 9, 5, 3, 11, 6, 1, 7];
const DEBIL = EXALT.map((s) => (s + 6) % 12);
const OWN = [[4], [3], [0, 7], [2, 5], [8, 11], [1, 6], [9, 10], [], []];
const FR = [
  { f: [1, 2, 4], e: [5, 6] }, { f: [0, 3], e: [] }, { f: [0, 1, 4], e: [3] }, { f: [0, 5], e: [1] },
  { f: [0, 1, 2], e: [3, 5] }, { f: [3, 6], e: [0, 1] }, { f: [3, 5], e: [0, 1, 2] },
  { f: [3, 5, 6], e: [0, 1, 2] }, { f: [3, 5, 6], e: [0, 1, 2] },
];
export const NAK = 360 / 27;
export const planetRel = (a, b) => (FR[a].f.includes(b) ? 'f' : FR[a].e.includes(b) ? 'e' : 'n');
export const BEN = new Set([3, 4, 5]);
export const KENDRA = [1, 4, 7, 10], TRIKONA = [5, 9], DUSTHANA = [6, 8, 12];
export const hType = (h) => (KENDRA.includes(h) ? 'kendra' : TRIKONA.includes(h) ? 'trikona' : DUSTHANA.includes(h) ? 'dusthana' : h === 3 || h === 11 ? 'upachaya' : 'neutral');
const ASPECTS = [[7], [7], [4, 7, 8], [7], [5, 7, 9], [7], [3, 7, 10], [7], [7]];
const COMB = [0, 12, 17, 14, 11, 10, 15, 0, 0];
export const DASHA_YEARS = [7, 20, 6, 10, 7, 18, 16, 19, 17];
export const DASHA_LORDS = [8, 5, 0, 1, 2, 7, 4, 6, 3];
export const YEAR_MS = 365.25 * 86400000;

export const YONI = [0, 1, 2, 3, 3, 4, 5, 2, 5, 6, 6, 7, 8, 9, 8, 9, 10, 10, 4, 11, 12, 11, 13, 0, 13, 7, 1];
export const GANA = [0, 1, 2, 1, 0, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0, 2, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0];
export const NADI = [0, 1, 2, 2, 1, 0, 0, 1, 2, 2, 1, 0, 0, 1, 2, 2, 1, 0, 0, 1, 2, 2, 1, 0, 0, 1, 2];
const VARNA = [1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0];
const GANDMOOL = [0, 8, 9, 17, 18, 26];

export function dignity(p, sign) {
  if (EXALT[p] === sign) return 'exalted';
  if (DEBIL[p] === sign) return 'debil';
  if (OWN[p].includes(sign)) return 'own';
  const l = SIGN_LORD[sign];
  if (FR[p].f.includes(l)) return 'friend';
  if (FR[p].e.includes(l)) return 'enemy';
  return 'neutral';
}
const DIG_SCORE = { exalted: 3, own: 2, friend: 1, neutral: 0, enemy: -1, debil: -2 };
export const houseOf = (sign, lagna) => ((sign - lagna + 12) % 12) + 1;

export function vargaSign(lon, n) {
  const s = Math.floor(lon / 30), d = lon - s * 30;
  if (n === 9) return Math.floor(lon / (30 / 9)) % 12;
  if (n === 10) return ((s % 2 === 0 ? s : s + 8) + Math.floor(d / 3)) % 12;
  if (n === 7) return ((s % 2 === 0 ? s : s + 6) + Math.floor(d / (30 / 7))) % 12;
  if (n === 12) return (s + Math.floor(d / 2.5)) % 12;
  if (n === 3) return (s + Math.floor(d / 10) * 4) % 12;
  return s;
}

export function dashaTimeline(moonLon, birthMs) {
  const n = Math.floor(moonLon / NAK), idx = n % 9, frac = (moonLon - n * NAK) / NAK;
  let start = birthMs - frac * DASHA_YEARS[idx] * YEAR_MS;
  const mds = [];
  for (let k = 0; k < 20; k++) {
    const i = (idx + k) % 9, yrs = DASHA_YEARS[i], end = start + yrs * YEAR_MS, ads = [];
    let s = start;
    for (let j = 0; j < 9; j++) {
      const ji = (i + j) % 9, dur = (yrs * DASHA_YEARS[ji] / 120) * YEAR_MS;
      ads.push({ lord: DASHA_LORDS[ji], start: s, end: s + dur }); s += dur;
    }
    mds.push({ lord: DASHA_LORDS[i], start, end, ads }); start = end;
  }
  return { mds, balance: DASHA_YEARS[idx] * (1 - frac), firstLord: DASHA_LORDS[idx] };
}
export function dashaAt(tl, ms) {
  for (const md of tl.mds) if (ms >= md.start && ms < md.end) {
    for (const ad of md.ads) if (ms >= ad.start && ms < ad.end) return { md, ad };
  }
  return { md: tl.mds[0], ad: tl.mds[0].ads[0] };
}

// timezone offset (hours) of an IANA zone at a wall-clock time
export function tzOffsetHours(tz, y, m, d, hh, mm) {
  try {
    const fmt = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
    const off = (utc) => {
      const p = Object.fromEntries(fmt.formatToParts(new Date(utc)).map((x) => [x.type, x.value]));
      return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - utc) / 3600000;
    };
    const g = Date.UTC(y, m - 1, d, hh, mm);
    return off(g - off(g) * 3600000);
  } catch (e) { return null; }
}

// sign-change timeline of a slow planet (Jupiter 4 / Saturn 6)
export function ingresses(planet, fromMs, toMs) {
  const out = []; const step = 10 * 86400000;
  const sg = (ms) => Math.floor(siderealPositions(jdFromMs(ms)).lon[planet] / 30);
  let prev = sg(fromMs); out.push({ ms: fromMs, sign: prev });
  for (let t = fromMs + step; t <= toMs; t += step) {
    const s = sg(t);
    if (s !== prev) {
      let lo = t - step, hi = t;
      while (hi - lo > 86400000) { const mid = (lo + hi) / 2; if (sg(mid) === prev) lo = mid; else hi = mid; }
      out.push({ ms: hi, sign: s }); prev = s;
    }
  }
  return out;
}

export function buildChart(inp) {
  const { name = '', gender = 'm', y, m, d, hh, mm, lat, lon, tz, place = '', today = new Date() } = inp;
  const jd = jdFromParts(y, m, d, hh + mm / 60 - tz);
  const birthMs = msFromJd(jd);
  const sp = siderealPositions(jd);
  const ayan = sp.ayanamsa;
  const ascLon = norm(ascendant(jd, lat, lon) - ayan);
  const lagnaSign = Math.floor(ascLon / 30);
  const P = sp.lon.map((L, i) => {
    const sign = Math.floor(L / 30);
    return { i, lon: L, sign, deg: L - sign * 30, nak: Math.floor(L / NAK), pada: Math.floor((L % NAK) / (NAK / 4)) + 1,
      house: houseOf(sign, lagnaSign), retro: sp.retro[i], dig: i > 6 ? dignity(i, sign) : dignity(i, sign) };
  });
  const sun = P[0].lon;
  P.forEach((p) => {
    const sep = Math.abs(((p.lon - sun + 540) % 360) - 180); const dist = 180 - sep;
    p.comb = p.i >= 2 && p.i <= 6 && dist < (p.i === 3 && p.retro ? 12 : p.i === 5 && p.retro ? 8 : COMB[p.i]);
    const ht = hType(p.house);
    p.str = DIG_SCORE[p.dig] + (ht === 'kendra' || ht === 'trikona' ? 1 : ht === 'dusthana' ? -1 : 0) - (p.comb ? 1 : 0);
    if (p.i > 6) p.str = Math.min(p.str, 1);
    p.lords = []; // houses ruled
    p.asp = ASPECTS[p.i].map((k) => ((p.house - 1 + k - 1) % 12) + 1);
  });
  for (let h = 1; h <= 12; h++) P[SIGN_LORD[(lagnaSign + h - 1) % 12]].lords.push(h);
  const H = Array.from({ length: 12 }, (_, k) => {
    const h = k + 1, sign = (lagnaSign + k) % 12;
    return { h, sign, lord: SIGN_LORD[sign], occ: P.filter((p) => p.house === h).map((p) => p.i), asp: P.filter((p) => p.asp.includes(h) && p.house !== h).map((p) => p.i) };
  });
  const moon = P[1], waxing = norm(moon.lon - sun) < 180;
  const age = (today.getTime() - birthMs) / YEAR_MS;
  const tl = dashaTimeline(moon.lon, birthMs);
  const vg = {};
  [9, 10, 7, 12, 3].forEach((n) => { vg[n] = { asc: vargaSign(ascLon, n), signs: P.map((p) => vargaSign(p.lon, n)) }; });
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const st = sunTimes(y, m, d, lat, lon, tz);
  const bh = hh + mm / 60;
  const vara = st && bh < st.rise ? (wd + 6) % 7 : wd;
  const el = norm(moon.lon - sun), tithi = Math.floor(el / 12), k60 = Math.floor(el / 6);
  const c = {
    name, gender, y, m, d, hh, mm, lat, lon, tz, place, birthMs, ayan, ascLon, lagnaSign, P, H, moon, waxing, age, adult: age >= 18,
    tl, now: dashaAt(tl, today.getTime()), vg, vara, sun: st, today: today.getTime(),
    tithi: { n: tithi, idx: tithi % 15 === 14 ? (tithi < 15 ? 14 : 15) : tithi % 15, shukla: tithi < 15 },
    yoga: Math.floor(norm(sun + moon.lon) / NAK),
    karana: k60 === 0 ? 10 : k60 >= 57 ? [7, 8, 9][k60 - 57] : (k60 - 1) % 7,
    avk: {
      varna: VARNA[moon.sign], yoni: YONI[moon.nak], gana: GANA[moon.nak], nadi: NADI[moon.nak], tatwa: moon.sign % 4,
      vashya: moon.sign === 8 ? (moon.deg < 15 ? 1 : 0) : moon.sign === 9 ? (moon.deg < 15 ? 0 : 2) : [0, 0, 1, 2, 3, 1, 1, 4, 0, 0, 1, 2][moon.sign],
      paya: [0, 1, 2, 3, 1, 0, 2, 3, 1, 2, 0, 3][moon.house - 1],
    },
  };
  c.yogas = detectYogas(c); c.dosha = detectDoshas(c); c.bala = balarishta(c);
  c.gochar = { jup: ingresses(4, birthMs, birthMs + 100 * YEAR_MS), sat: ingresses(6, birthMs, birthMs + 100 * YEAR_MS) };
  return c;
}

const sameSign = (a, b) => a.sign === b.sign;
const rel = (a, b) => ((b.sign - a.sign + 12) % 12) + 1; // house of b counted from a

export function detectYogas(c) {
  const P = c.P, out = [];
  const [Su, Mo, Ma, Me, Ju, Ve, Sa, Ra, Ke] = P;
  if ([1, 4, 7, 10].includes(rel(Mo, Ju)) && Ju.dig !== 'debil') out.push({ id: 'gajakesari' });
  if (sameSign(Su, Me)) out.push({ id: 'budhaditya' });
  if (sameSign(Mo, Ma)) out.push({ id: 'chandramangala' });
  [[2, 0], [3, 1], [4, 2], [5, 3], [6, 4]].forEach(([pi, k]) => {
    const p = P[pi];
    if ((p.dig === 'exalted' || p.dig === 'own') && [1, 4, 7, 10].includes(p.house)) out.push({ id: 'mahapurusha', k, p: pi });
  });
  const lordsOf = (hs) => [...new Set(hs.map((h) => c.H[h - 1].lord))];
  const kl = lordsOf([1, 4, 7, 10]), tl = lordsOf([1, 5, 9]);
  const related = (a, b) => a !== b && (sameSign(P[a], P[b]) || (P[a].sign === SIGN_LORD.indexOf(b) && false) || (SIGN_LORD[P[a].sign] === b && SIGN_LORD[P[b].sign] === a) || rel(P[a], P[b]) === 7);
  let raja = false;
  kl.forEach((a) => tl.forEach((b) => { if (a !== b && related(a, b)) raja = true; }));
  if (raja) out.push({ id: 'raja' });
  const l2 = c.H[1].lord, l11 = c.H[10].lord, l5 = c.H[4].lord, l9 = c.H[8].lord;
  if ((l2 !== l11 && related(l2, l11)) || (l5 !== l9 && related(l5, l9)) || (l9 !== l11 && related(l9, l11))) out.push({ id: 'dhana' });
  if ([6, 8, 12].some((h) => { const l = c.H[h - 1].lord; return [6, 8, 12].includes(P[l].house); })) out.push({ id: 'viparita' });
  if (P.slice(0, 7).some((p) => p.dig === 'debil' && ([1, 4, 7, 10].includes(P[SIGN_LORD[p.sign]].house) || [1, 4, 7, 10].includes(rel(Mo, P[SIGN_LORD[p.sign]]))))) out.push({ id: 'neechabhanga' });
  const near = [0, 2, 3, 4, 5, 6].map((i) => rel(Mo, P[i]));
  const has2 = near.includes(2), has12 = near.includes(12);
  if (!has2 && !has12 && !near.includes(1)) out.push({ id: 'kemadruma' });
  if (has2 && has12) out.push({ id: 'durudhara' });
  const fromSun = [1, 2, 3, 4, 5, 6].map((i) => rel(Su, P[i]));
  const v2 = [2, 3, 4, 5, 6].some((i) => rel(Su, P[i]) === 2), v12 = [2, 3, 4, 5, 6].some((i) => rel(Su, P[i]) === 12);
  if (v2 || v12) out.push({ id: 'vesi', k: v2 && v12 ? 2 : v2 ? 0 : 1 });
  if ([4, 5, 3].every((i) => [1, 4, 7, 10, 5, 9, 2].includes(P[i].house))) out.push({ id: 'saraswati' });
  if ([3, 4, 5].some((i) => P[i].house === 10)) out.push({ id: 'amala' });
  const ex = []; for (let a = 0; a < 7; a++) for (let b = a + 1; b < 7; b++) if (SIGN_LORD[P[a].sign] === b && SIGN_LORD[P[b].sign] === a) ex.push([a, b]);
  if (ex.length) out.push({ id: 'parivartana', pairs: ex });
  const l9p = P[l9];
  if ([1, 4, 5, 7, 9, 10].includes(l9p.house) && (l9p.dig === 'own' || l9p.dig === 'exalted') && P[c.H[0].lord].str >= 1) out.push({ id: 'lakshmi' });
  return out;
}

export function detectDoshas(c) {
  const P = c.P, [Su, Mo, Ma, Me, Ju, Ve, Sa, Ra, Ke] = P, d = {};
  const mh = [Ma.house, rel(Mo, Ma), rel(Ve, Ma)];
  const bad = [1, 2, 4, 7, 8, 12];
  const lvl = (h) => (h === 7 || h === 8 ? 3 : h === 1 || h === 4 || h === 12 ? 2 : h === 2 ? 1 : 0);
  const cancel = [];
  if ([0, 7, 9].includes(Ma.sign)) cancel.push('own');
  if (Ju.sign === Ma.sign || Ju.asp.includes(Ma.house)) cancel.push('jup');
  if (sameSign(Mo, Ma)) cancel.push('moon');
  d.mangal = { houses: mh, level: bad.includes(mh[0]) ? lvl(mh[0]) : 0, fromMoon: bad.includes(mh[1]), fromVenus: bad.includes(mh[2]), cancel };
  d.mangal.present = d.mangal.level > 0 || d.mangal.fromMoon;
  if (!d.mangal.level && d.mangal.fromMoon) d.mangal.level = 1;
  const off = P.slice(0, 7).map((p) => norm(p.lon - Ra.lon));
  d.ksy = off.every((x) => x < 180) ? { type: Ra.house - 1 } : off.every((x) => x > 180) ? { kalamrita: true } : null;
  const pit = [];
  if (Su.house === 9) pit.push(0);
  if (sameSign(Su, Ra) || sameSign(Su, Ke)) pit.push(1);
  if (sameSign(Su, Sa)) pit.push(2);
  if ([Ra.house, Ke.house].includes(9)) pit.push(3);
  d.pitru = pit;
  d.guruch = sameSign(Ju, Ra) || sameSign(Ju, Ke);
  d.grahan = sameSign(Su, Ra) || sameSign(Su, Ke) ? 'sun' : sameSign(Mo, Ra) || sameSign(Mo, Ke) ? 'moon' : null;
  d.shrapit = sameSign(Sa, Ra);
  d.gandmool = GANDMOOL.includes(Mo.nak);
  return d;
}

export function satFromMoon(c, ms) {
  let s = c.gochar.sat[0].sign;
  for (const g of c.gochar.sat) if (g.ms <= ms) s = g.sign;
  return ((s - c.moon.sign + 12) % 12) + 1;
}
export function jupFromMoon(c, ms) {
  let s = c.gochar.jup[0].sign;
  for (const g of c.gochar.jup) if (g.ms <= ms) s = g.sign;
  return ((s - c.moon.sign + 12) % 12) + 1;
}
// Sade Sati periods (Saturn in 12/1/2 from Moon sign)
export function sadeSati(c) {
  const out = []; const sat = c.gochar.sat; let cur = null;
  sat.forEach((g, i) => {
    const h = ((g.sign - c.moon.sign + 12) % 12) + 1, end = sat[i + 1] ? sat[i + 1].ms : c.birthMs + 100 * YEAR_MS;
    if ([12, 1, 2].includes(h)) {
      if (cur && cur.end === g.ms) { cur.end = end; cur.phases.push({ h, from: g.ms, to: end }); } else { cur = { start: g.ms, end, phases: [{ h, from: g.ms, to: end }] }; out.push(cur); }
    }
  });
  return out;
}

export function balarishta(c) {
  const P = c.P, [Su, Mo, Ma, Me, Ju, Ve, Sa, Ra, Ke] = P;
  const MAL = [0, 2, 6, 7, 8];
  const influ = (target, h) => ({
    mal: P.filter((p) => MAL.includes(p.i) && p.i !== target.i && (p.house === h || p.asp.includes(h))).map((p) => p.i),
    ben: P.filter((p) => [3, 4, 5].includes(p.i) && p.i !== target.i && (p.house === h || p.asp.includes(h))).map((p) => p.i),
  });
  const mi = influ(Mo, Mo.house), li = influ({ i: -1 }, 1);
  const ll = P[c.H[0].lord];
  const rules = [];
  const dus = [6, 8, 12].includes(Mo.house);
  if (dus && mi.mal.length && !mi.ben.length) rules.push({ id: 'moon_dusthana', w: 3, who: [1, ...mi.mal] });
  else if (dus && (!c.waxing || Mo.dig === 'debil')) rules.push({ id: 'moon_weak', w: 1, who: [1] });
  const at = (h) => c.H[(h - 1 + 12) % 12];
  const malIn = (h) => at(h).occ.filter((i) => MAL.includes(i));
  if (malIn(Mo.house + 1 > 12 ? 1 : Mo.house + 1).length && malIn(Mo.house - 1 < 1 ? 12 : Mo.house - 1).length && !mi.ben.length) rules.push({ id: 'moon_kartari', w: 2, who: [1] });
  if (malIn(2).length && malIn(12).length && !li.ben.length) rules.push({ id: 'lagna_kartari', w: 2, who: [...malIn(2), ...malIn(12)] });
  const lli = influ(ll, ll.house);
  if ([6, 8, 12].includes(ll.house) && (ll.dig === 'debil' || ll.comb || (lli.mal.length && !lli.ben.length))) rules.push({ id: 'lord_afflicted', w: 2, who: [ll.i] });
  if ((Ma.house === Sa.house && [1, 7, 8].includes(Ma.house)) || (Ma.house === 1 && Sa.house === 7) || (Sa.house === 1 && Ma.house === 7)) rules.push({ id: 'mars_saturn', w: 2, who: [2, 6] });
  if (sameSign(Mo, Ra) || sameSign(Mo, Ke)) rules.push({ id: 'nodal_moon', w: 1, who: [1, sameSign(Mo, Ra) ? 7 : 8] });
  const g = (lon) => { const s = Math.floor(lon / 30), dd = lon - s * 30; return ([3, 7, 11].includes(s) && dd > 26.6667) || ([4, 8, 0].includes(s) && dd < 3.3334); };
  if (g(Mo.lon) || g(c.ascLon)) rules.push({ id: 'gandanta', w: 1, who: [1] });
  const cancels = [];
  const kendraFromLagna = (p) => [1, 4, 7, 10].includes(p.house);
  if (kendraFromLagna(Ju) || Ju.asp.includes(1)) cancels.push({ id: 'jup_lagna', w: 2 });
  if (Ju.sign === Mo.sign || Ju.asp.includes(Mo.house)) cancels.push({ id: 'jup_moon', w: 2 });
  if (c.waxing && !dus && Mo.dig !== 'debil') cancels.push({ id: 'moon_strong', w: 1 });
  if (ll.str >= 2 || ([1, 4, 5, 7, 9, 10].includes(ll.house) && ll.str >= 1)) cancels.push({ id: 'lord_strong', w: 1 });
  if ([3, 5].some((i) => kendraFromLagna(P[i]))) cancels.push({ id: 'ben_kendra', w: 1 });
  if (Mo.dig === 'own' || Mo.dig === 'exalted') cancels.push({ id: 'moon_dignity', w: 1 });
  const rw = rules.reduce((a, r) => a + r.w, 0), cw = cancels.reduce((a, r) => a + r.w, 0);
  const score = rw - cw;
  const level = !rules.length ? 0 : score <= 0 ? 1 : score <= 2 ? 2 : score <= 4 ? 3 : 4; // 0 none 1 neutralised 2 mild 3 moderate 4 strong
  const who = new Set(rules.flatMap((r) => r.who)); who.add(1); who.add(c.H[0].lord);
  let periods = [];
  const scan = (both) => c.tl.mds.forEach((md) => md.ads.forEach((ad) => {
    const a0 = (ad.start - c.birthMs) / YEAR_MS, a1 = (ad.end - c.birthMs) / YEAR_MS;
    if (a1 > 0 && a0 < 8 && who.has(ad.lord) && (!both || who.has(md.lord))) periods.push({ md: md.lord, ad: ad.lord, from: Math.max(ad.start, c.birthMs), to: ad.end });
  }));
  scan(true); if (!periods.length) scan(false);
  return { rules, cancels, score, level, periods: periods.slice(0, 6) };
}
