import { SIGN_LORD, hType, NAK, DASHA_YEARS, YEAR_MS, satFromMoon, jupFromMoon, sadeSati } from '../astro/chart.js';
import { forecastYear } from '../astro/forecast.js';
import { getPack } from '../i18n/index.js';

const pad = (n) => String(n).padStart(2, '0');
export const fill = (s, v = {}) => String(s).replace(/\{(\w+)\}/g, (_, k) => (v[k] === undefined ? '' : v[k]));
const BEN = [3, 4, 5];
const BODY_SIGN = (L, s) => L.body[s];

export function buildReport(c, { lang = 'en', tier = 'basic', style = 'south', brand = 'VSP Astrology' } = {}) {
  const L = getPack(lang), t = L.t, P = c.P, adult = c.adult;
  const rank = { basic: 0, premium: 1, plus: 2 }[tier] || 0;
  const nm = (i) => L.planet[i], sg = (s) => L.sign[s], hn = (n) => fill(t.hn, { n }), ar = (h) => L.area[h - 1];
  const dt = (ms) => { const x = new Date(ms + c.tz * 3600000); return `${pad(x.getUTCDate())}/${pad(x.getUTCMonth() + 1)}/${x.getUTCFullYear()}`; };
  const deg = (x) => `${Math.floor(x)}°${pad(Math.floor((x % 1) * 60))}′`;
  const ymd = (yrs) => { const y = Math.floor(yrs), m = Math.floor((yrs - y) * 12), d = Math.floor(((yrs - y) * 12 - m) * 30.4); return fill(t.ymd, { y, m, d }); };
  const lordName = (s) => nm(SIGN_LORD[s]);
  const mdn = (i) => `${nm(i)}`;
  const letter = L.syl[c.moon.nak][c.moon.pada - 1];
  const nakLord = (n) => [8, 5, 0, 1, 2, 7, 4, 6, 3][n % 9];
  const pages = [];
  const add = (title, blocks, extra = {}) => pages.push({ title, blocks, ...extra });
  const kv = (rows) => ({ t: 'kv', rows });
  const p = (text) => ({ t: 'p', text });
  const h = (text) => ({ t: 'h', text });
  const call = (tone, title, text) => ({ t: 'call', tone, title, text });
  const bl = (items) => ({ t: 'ul', items });
  const table = (head, rows) => ({ t: 'table', head, rows });
  const sentenceCase = (s) => s;

  // ---------- charts ----------
  const cells = (signs, ascSign) => {
    const out = Array.from({ length: 12 }, () => []);
    out[ascSign].push(t.asc);
    signs.forEach((s, i) => out[s].push(L.pAbbr[i] + (P[i].retro && i < 7 ? '*' : '')));
    return out;
  };
  const chartBlock = (title, signs, asc) => ({ t: 'chart', title, style, asc, cells: cells(signs, asc), signNames: L.sign });
  const d1 = P.map((x) => x.sign);

  // ---------- helpers for analysis ----------
  const occTxt = (arr) => arr.map(nm).join(', ');
  const status = (x) => [x.retro && x.i < 7 ? t.retro : '', x.comb ? t.combust : ''].filter(Boolean).join(', ') || t.direct;
  const analyze = (hh) => {
    const H = c.H[hh - 1], lp = P[H.lord];
    let s = lp.str;
    H.occ.forEach((i) => { s += BEN.includes(i) ? 1 : (hh === 6 || hh === 8 || hh === 12 ? 0.3 : -1); });
    H.asp.forEach((i) => { s += BEN.includes(i) ? 0.5 : -0.5; });
    return { hh, H, lp, score: s };
  };
  const lvl = (s) => (s >= 2.5 ? 2 : s >= 0.8 ? 1 : 0);
  const houseLines = (hh) => {
    const a = analyze(hh), H = a.H, lp = a.lp;
    const out = [fill(t.hLord, { h: hn(hh), sign: sg(H.sign), lord: nm(H.lord), lh: hn(lp.house), lsign: sg(lp.sign), dig: L.dig[lp.dig], type: L.htype[hType(lp.house)], pa: ar(lp.house) })];
    out.push(H.occ.length ? fill(t.hOcc, { h: hn(hh), pl: occTxt(H.occ), eff: H.occ.some((i) => !BEN.includes(i)) && !H.occ.every((i) => !BEN.includes(i)) ? t.effMixed : H.occ.every((i) => BEN.includes(i)) ? t.effBen : t.effMal }) : fill(t.hEmpty, { h: hn(hh) }));
    if (H.asp.length) out.push(fill(t.hAsp, { pl: occTxt(H.asp) }));
    return { lines: out, score: a.score };
  };
  const windows = (sig, minAge, maxAge) => {
    const S = new Set(sig), now = Math.max(c.today, c.birthMs + minAge * YEAR_MS), out = [];
    c.tl.mds.forEach((md) => md.ads.forEach((ad) => {
      const a0 = (ad.start - c.birthMs) / YEAR_MS;
      if (ad.end > now && a0 <= maxAge && S.has(md.lord) && S.has(ad.lord)) out.push({ md: md.lord, ad: ad.lord, from: Math.max(ad.start, now), to: ad.end });
    }));
    if (out.length < 2) c.tl.mds.forEach((md) => md.ads.forEach((ad) => {
      const a0 = (ad.start - c.birthMs) / YEAR_MS;
      if (ad.end > now && a0 <= maxAge && S.has(ad.lord) && (BEN.includes(md.lord) || S.has(md.lord)) && !out.find((o) => o.from === Math.max(ad.start, now))) out.push({ md: md.lord, ad: ad.lord, from: Math.max(ad.start, now), to: ad.end });
    }));
    return out.sort((x, y) => x.from - y.from).slice(0, 3).map((w) => `${dt(w.from)} – ${dt(w.to)} (${nm(w.md)}–${nm(w.ad)})`);
  };
  const CATS = {
    personality: { hs: [1], k: [0, 1], win: null },
    education: { hs: [4, 5], k: [3, 4], win: [5, 30] },
    career: { hs: [10, 6], k: [0, 6], win: [18, 60] },
    wealth: { hs: [2, 11], k: [4], win: [18, 70] },
    marriage: { hs: [7], k: c.gender === 'f' ? [4, 5] : [5], win: [20, 40] },
    children: { hs: [5], k: [4], win: [22, 45] },
    home: { hs: [4, 2], k: [2, 5], win: [22, 60] },
    health: { hs: [1, 6], k: [0, 1], win: null },
    travel: { hs: [12, 9], k: [7], win: [18, 60] },
    spirit: { hs: [9, 12], k: [4, 8], win: null },
  };
  const catPage = (key) => {
    const cf = CATS[key], parts = cf.hs.map(houseLines), K = cf.k.map((i) => P[i]);
    const score = parts.reduce((s, x) => s + x.score, 0) / parts.length + (K.reduce((s, x) => s + x.str, 0) / K.length) * 0.5;
    const level = lvl(score), blocks = [];
    blocks.push(p(t.cat[key].intro));
    cf.hs.forEach((hh, ix) => { blocks.push(h(`${hn(hh)} · ${L.bhava[hh - 1]}`)); blocks.push(p(parts[ix].lines.join(' '))); });
    blocks.push(p(K.map((x) => fill(t.karaka, { p: nm(x.i), sign: sg(x.sign), h: hn(x.house), dig: L.dig[x.dig], gift: x.str >= 1 ? L.gift[x.i] : L.caut[x.i], eff: x.str >= 1 ? t.karGood : t.karCaut })).join(' ')));
    if (key === 'health') {
      const s6 = (c.lagnaSign + 5) % 12;
      blocks.push(p(fill(t.healthBody, { b1: BODY_SIGN(L, c.lagnaSign), s1: sg(c.lagnaSign), b6: BODY_SIGN(L, s6), s6: sg(s6) })));
    }
    if (key === 'marriage') {
      const m = c.dosha.mangal;
      blocks.push(p(m.present && m.level ? fill(t.marrMangal, { lvl: L.lvl3[Math.max(0, m.level - 1)] }) : t.marrNoMangal));
      blocks.push(p(fill(t.spouse, { sign: sg((c.lagnaSign + 6) % 12), lord: lordName((c.lagnaSign + 6) % 12), lh: hn(P[SIGN_LORD[(c.lagnaSign + 6) % 12]].house) })));
    }
    blocks.push(call(level === 2 ? 'good' : level === 1 ? 'info' : 'warn', t.verdictTitle[level], fill(t.verdict[level], { cat: t.cat[key].name })));
    if (cf.win && adult !== false) {
      const sig = [...new Set([...cf.hs.map((x) => c.H[x - 1].lord), ...cf.k])];
      const w = windows(sig, cf.win[0], cf.win[1]);
      if (w.length) blocks.push(p(fill(t.windows, { cat: t.cat[key].name }) + ' ' + w.join(' · ')));
    }
    blocks.push(p(!adult && t.cat[key].kid ? t.cat[key].kid : t.cat[key].advice));
    return { title: t.cat[key].name, blocks, level };
  };
  const tips = (i) => L.rem[i];
  const remKV = (i) => {
    const r = L.rem[i];
    return kv([[t.gem, adult ? r.gem : t.noGemKid], [t.metal, r.metal], [t.day, L.weekday[[0, 1, 2, 3, 4, 5, 6, 6, 2][i]]], [t.deityL, r.deity], [t.mantra, r.mantra], [t.donate, r.donate], [t.color, r.color], [t.direction, r.dir]]);
  };

  // =============== COVER ===============
  const dnow = c.now;
  add(adult ? t.title : t.babyTitle, [], {
    type: 'cover',
    cover: {
      heading: adult ? t.title : t.babyTitle, name: c.name, plan: t.plan[tier], prepared: fill(t.prepared, { date: dt(c.today) }), brand,
      rows: [[t.dob, `${pad(c.d)}/${pad(c.m)}/${c.y}, ${pad(c.hh)}:${pad(c.mm)}`], [t.pob, c.place], [t.lagna, sg(c.lagnaSign)], [t.moonSign, sg(c.moon.sign)],
        [t.nakshatra, `${L.nak[c.moon.nak]} (${t.pada} ${c.moon.pada})`], [t.nameLetter, letter], [t.sunSign, sg(P[0].sign)], [t.curDasha, `${nm(dnow.md.lord)} – ${nm(dnow.ad.lord)}`]],
    },
  });

  // =============== BASIC ===============
  const tp = c.tithi;
  add(t.pBirth, [
    kv([
      [t.name, c.name], [t.gender, c.gender === 'f' ? t.female : t.male], [t.dob, `${pad(c.d)}/${pad(c.m)}/${c.y}`], [t.tob, `${pad(c.hh)}:${pad(c.mm)}`],
      [t.pob, c.place], [t.coords, `${c.lat.toFixed(3)}°N, ${c.lon.toFixed(3)}°E`], [t.tzone, `UTC${c.tz >= 0 ? '+' : ''}${c.tz}`], [t.age, fill(t.ageYears, { n: Math.floor(c.age) })],
      [t.sunrise, c.sun ? `${pad(Math.floor(c.sun.rise))}:${pad(Math.floor((c.sun.rise % 1) * 60))}` : '—'], [t.sunset, c.sun ? `${pad(Math.floor(c.sun.set))}:${pad(Math.floor((c.sun.set % 1) * 60))}` : '—'],
      [t.vara, L.weekday[c.vara]], [t.tithi, `${L.paksha[tp.shukla ? 0 : 1]} ${L.tithi[tp.idx]}`], [t.nakshatra, `${L.nak[c.moon.nak]} (${t.pada} ${c.moon.pada})`],
      [t.yoga, L.yoga[c.yoga]], [t.karana, L.karana[c.karana]], [t.ayanamsa, `${deg(c.ayan)} (Lahiri)`],
      [t.lagna, `${sg(c.lagnaSign)} ${deg(c.ascLon % 30)}`], [t.moonSign, `${sg(c.moon.sign)} ${deg(c.moon.deg)}`], [t.sunSign, `${sg(P[0].sign)} ${deg(P[0].deg)}`],
      [t.dashaBirth, `${nm(c.tl.firstLord)} · ${t.balance}: ${ymd(c.tl.balance)}`],
    ]),
    p(t.method),
  ]);
  const nlord = nakLord(c.moon.nak), lucky = SIGN_LORD[c.lagnaSign];
  add(t.pAvk, [
    kv([
      [t.nakshatra, `${L.nak[c.moon.nak]} – ${t.pada} ${c.moon.pada}`], [t.nameLetter, `${letter}`], [t.nameLetters, L.syl[c.moon.nak].join(' · ')], [t.deity, L.deity[c.moon.nak]],
      [t.rasiLord, lordName(c.moon.sign)], [t.nakLord, nm(nlord)], [t.varna, L.varna[c.avk.varna]], [t.vashya, L.vashya[c.avk.vashya]], [t.yoni, L.yoni[c.avk.yoni]],
      [t.gana, L.gana[c.avk.gana]], [t.nadi, L.nadi[c.avk.nadi]], [t.paya, L.paya[c.avk.paya]], [t.tatwa, L.tatwa[c.avk.tatwa]],
    ]),
    h(t.luckyH),
    kv([[t.luckyNo, [1, 2, 9, 5, 3, 6, 8, 4, 7][lucky]], [t.luckyColor, L.rem[lucky].color], [t.luckyDay, L.weekday[[0, 1, 2, 3, 4, 5, 6, 6, 2][lucky]]], [t.luckyGem, adult ? L.rem[lucky].gem : t.noGemKid], [t.luckyDir, L.rem[lucky].dir]]),
    p(fill(t.nakText, { nak: L.nak[c.moon.nak], pada: c.moon.pada, lord: nm(nlord), deity: L.deity[c.moon.nak], gift: L.gift[nlord] })),
  ]);
  add(t.pCharts, [
    chartBlock(t.cRasi, d1, c.lagnaSign), chartBlock(t.cNav, c.vg[9].signs, c.vg[9].asc), chartBlock(t.cMoon, d1, c.moon.sign), p(t.chartNote),
  ]);
  add(t.pPos, [table([t.planet, t.longitude, t.sign, t.nakPada, t.house, t.dignity, t.status],
    [[t.asc, deg(c.ascLon % 30), sg(c.lagnaSign), `${L.nak[Math.floor(c.ascLon / NAK)]}`, hn(1), '', '']].concat(P.map((x) => [nm(x.i), deg(x.deg), sg(x.sign), `${L.nak[x.nak]} (${x.pada})`, hn(x.house), L.dig[x.dig], status(x)])))]);
  add(t.pBhava, [table([t.house, t.sign, t.lord, t.lordIn, t.occupants, t.aspectedBy],
    c.H.map((x) => [`${hn(x.h)} · ${L.bhava[x.h - 1]}`, sg(x.sign), nm(x.lord), hn(P[x.lord].house), occTxt(x.occ) || '—', occTxt(x.asp) || '—']))]);
  const ll = P[SIGN_LORD[c.lagnaSign]], mp = c.moon;
  add(t.pSummary, [
    call('info', `${t.lagna}: ${sg(c.lagnaSign)}`, fill(t.lagnaText, { sign: sg(c.lagnaSign), elem: L.elem[c.lagnaSign % 4], mod: L.mod[c.lagnaSign % 3], key: L.signKey[c.lagnaSign], elemT: L.elemT[c.lagnaSign % 4], modT: L.modT[c.lagnaSign % 3], lord: nm(ll.i), lh: hn(ll.house), dig: L.dig[ll.dig], area: ar(ll.house) })),
    call('info', `${t.moonSign}: ${sg(mp.sign)}`, fill(t.moonText, { sign: sg(mp.sign), elem: L.elem[mp.sign % 4], key: L.signKey[mp.sign], nak: L.nak[mp.nak], pada: mp.pada, nlord: nm(nlord), deity: L.deity[mp.nak], gift: L.gift[nlord], mh: hn(mp.house), area: ar(mp.house) })),
    call('info', `${t.sunSign}: ${sg(P[0].sign)}`, fill(t.sunText, { sign: sg(P[0].sign), key: L.signKey[P[0].sign], sh: hn(P[0].house), area: ar(P[0].house) })),
  ]);
  // dasha
  const ageAt = (ms) => Math.max(0, Math.floor((ms - c.birthMs) / YEAR_MS));
  const mdRows = c.tl.mds.filter((m) => m.end > c.birthMs && (m.start - c.birthMs) / YEAR_MS < 100).map((m) => [nm(m.lord), dt(Math.max(m.start, c.birthMs)), dt(m.end), `${ageAt(m.start)} – ${ageAt(m.end)}`, `${DASHA_YEARS[[8, 5, 0, 1, 2, 7, 4, 6, 3].indexOf(m.lord)]}`]);
  const cm = c.now.md, ca = c.now.ad, mpl = P[cm.lord];
  add(t.pDasha, [
    kv([[t.dashaBirth, nm(c.tl.firstLord)], [t.balance, ymd(c.tl.balance)], [t.curDasha, `${nm(cm.lord)} – ${nm(ca.lord)}`], [t.antarEnds, dt(ca.end)]]),
    table([t.md, t.from, t.to, t.ageCol, t.years], mdRows),
    p(fill(t.mdText, { md: nm(cm.lord), from: dt(cm.start), to: dt(cm.end), ad: nm(ca.lord), adEnd: dt(ca.end), mh: hn(mpl.house), sign: sg(mpl.sign), dig: L.dig[mpl.dig], lords: mpl.lords.map(hn).join(', ') || '—', gift: L.gift[cm.lord] }) + ' ' + (mpl.str >= 1 ? t.mdGood : fill(t.mdCaut, { caut: L.caut[cm.lord] }))),
  ]);
  // doshas summary (basic) / detail
  const D = c.dosha, dosh = [];
  const dosha = (title, present, yes, no, rem) => dosh.push(call(present ? 'warn' : 'good', `${title} – ${present ? t.present : t.absent}`, present ? `${yes} ${rem ? t.remPrefix + ' ' + rem : ''}` : no));
  { const m = D.mangal;
    dosha(t.dMangal, m.present && m.level > 0, fill(t.mangalYes, { m1: hn(m.houses[0]), m2: hn(m.houses[1]), m3: hn(m.houses[2]), lvl: L.lvl3[Math.max(0, m.level - 1)] }) + (m.cancel.length ? ' ' + fill(t.mangalCancel, { list: m.cancel.map((k) => t.mcancel[k]).join(', ') }) : ''), t.mangalNo, t.mangalRem); }
  dosha(t.dKsy, !!(D.ksy && !D.ksy.kalamrita), D.ksy && !D.ksy.kalamrita ? fill(t.ksyYes, { type: L.ksy[D.ksy.type], h: hn(D.ksy.type + 1) }) : '', D.ksy && D.ksy.kalamrita ? t.ksyKalamrita : t.ksyNo, t.ksyRem);
  dosha(t.dPitru, D.pitru.length > 0, fill(t.pitruYes, { list: D.pitru.map((k) => t.pitruWhy[k]).join('; ') }), t.pitruNo, t.pitruRem);
  dosha(t.dGuru, D.guruch, t.guruYes, t.guruNo, t.guruRem);
  dosha(t.dGrahan, !!D.grahan, D.grahan ? fill(t.grahanYes, { lum: D.grahan === 'sun' ? nm(0) : nm(1) }) : '', t.grahanNo, t.grahanRem);
  dosha(t.dShrapit, D.shrapit, t.shrapitYes, t.shrapitNo, t.shrapitRem);
  dosha(t.dGand, D.gandmool, fill(t.gandYes, { nak: L.nak[c.moon.nak] }), t.gandNo, t.gandRem);
  const ss = sadeSati(c), nowSat = satFromMoon(c, c.today), inSS = [12, 1, 2].includes(nowSat);
  const futureSS = ss.find((x) => x.end > c.today);
  const ssText = inSS ? fill(t.ssNow, { ph: t.ssPhase[[12, 1, 2].indexOf(nowSat)] }) + (futureSS ? ' ' + fill(t.ssRange, { a: dt(futureSS.start), b: dt(futureSS.end) }) : '') : futureSS ? fill(t.ssNext, { a: dt(futureSS.start), b: dt(futureSS.end) }) : t.ssNone;
  dosh.push(call(inSS ? 'warn' : 'info', t.dSade, ssText + ' ' + (inSS ? t.ssRem : '')));
  const B = c.bala;
  dosh.push(call(B.level >= 3 ? 'warn' : B.level >= 2 ? 'info' : 'good', `${t.dBala} – ${t.balaLevel[B.level]}`, B.level === 0 ? t.balaNo : (adult ? t.balaAdultNote : t.balaYesShort)));
  add(t.pDosha, dosh);

  // balarishta page(s)
  if (rank >= 1 || !adult) {
    const bb = [call(B.level >= 3 ? 'warn' : B.level >= 2 ? 'info' : 'good', t.balaVerdictTitle, t.balaVerdict[B.level]), p(t.balaIntro)];
    if (B.rules.length) { bb.push(h(t.balaFound)); bb.push(bl(B.rules.map((r) => `${t.bRule[r.id]} (${r.who.map(nm).join(', ')})`))); }
    if (B.cancels.length) { bb.push(h(t.balaCancel)); bb.push(bl(B.cancels.map((r) => t.bCancel[r.id]))); }
    if (B.rules.length && B.periods.length) {
      bb.push(h(t.balaPeriods)); bb.push(p(t.balaPeriodsNote));
      bb.push(table([t.md, t.ad, t.from, t.to], B.periods.map((x) => [nm(x.md), nm(x.ad), dt(x.from), dt(x.to)])));
    }
    if (B.level >= 2) { bb.push(h(t.balaCare)); bb.push(bl(t.balaCareList)); }
    bb.push(p(t.balaMedical));
    add(t.pBala, bb);
  }

  // =============== PREMIUM ===============
  if (rank >= 1) {
    const Y = c.yogas, yb = [];
    Y.forEach((y) => {
      const nameTxt = y.id === 'mahapurusha' ? L.mahaName[y.k] : y.id === 'vesi' ? L.vesiName[y.k] : L.yogaName[y.id];
      const extra = y.id === 'mahapurusha' ? ` (${nm(y.p)})` : y.id === 'parivartana' ? ` (${y.pairs.map((x) => nm(x[0]) + '↔' + nm(x[1])).join(', ')})` : '';
      yb.push(call(['kemadruma'].includes(y.id) ? 'warn' : 'good', nameTxt + extra, L.yogaText[y.id === 'vesi' ? 'vesi' : y.id]));
    });
    add(t.pYoga, [p(t.yogaIntro)].concat(yb.length ? yb : [p(t.noYoga)]));
    if (rank >= 0) {
      for (let i = 0; i < 9; i++) {
        const x = P[i], blocks = [];
        blocks.push(kv([[t.sign, `${sg(x.sign)} ${deg(x.deg)}`], [t.nakshatra, `${L.nak[x.nak]} (${t.pada} ${x.pada})`], [t.house, hn(x.house)], [t.dignity, L.dig[x.dig]], [t.status, status(x)], [t.lordOf, x.lords.map(hn).join(', ') || '—'], [t.aspects, x.asp.map(hn).join(', ')]]));
        blocks.push(p(fill(t.pih, { p: nm(i), h: hn(x.house), area: ar(x.house), gift: L.gift[i] }) + ' ' + (x.str >= 1 ? t.pihGood : fill(t.pihCaut, { caut: L.caut[i] }))));
        blocks.push(p(fill(L.digText[x.dig], { p: nm(i), sign: sg(x.sign) }) + (x.retro && i < 7 ? ' ' + fill(t.retroText, { p: nm(i) }) : '') + (x.comb ? ' ' + fill(t.combText, { p: nm(i) }) : '')));
        x.lords.forEach((hh) => blocks.push(p(fill(t.lordPlace, { p: nm(i), a: hn(hh), aa: ar(hh), ph: hn(x.house), type: L.htype[hType(x.house)], pa: ar(x.house) }))));
        blocks.push(p(fill(t.pnak, { p: nm(i), nak: L.nak[x.nak], lord: nm(nakLord(x.nak)), gift: L.gift[nakLord(x.nak)] })));
        blocks.push(h(t.remedyH)); blocks.push(remKV(i));
        add(`${nm(i)} – ${sg(x.sign)}`, blocks);
      }
      const keys = adult ? ['personality', 'education', 'career', 'wealth', 'marriage', 'children', 'home', 'health', 'travel', 'spirit'] : ['personality', 'health', 'education', 'home', 'spirit'].concat(rank >= 2 ? ['career', 'wealth', 'travel'] : []);
      keys.forEach((k) => { const r = catPage(k); add(r.title, r.blocks, { level: r.level }); });
      // remedies
      const weak = P.slice(0, 9).filter((x) => x.str < 0).map((x) => x.i);
      const rem = [...new Set([c.now.md.lord, c.now.ad.lord, SIGN_LORD[c.lagnaSign], ...weak])].slice(0, 6);
      const rb = [p(t.remIntro)];
      rem.forEach((i) => { rb.push(h(`${nm(i)}${weak.includes(i) ? ' · ' + t.weakTag : ''}${i === c.now.md.lord ? ' · ' + t.mdTag : ''}`)); rb.push(remKV(i)); });
      add(t.pRemedy, rb.slice(0, 1 + 2 * 3)); if (rb.length > 7) add(t.pRemedy + ' (2)', [rb[0]].concat(rb.slice(7)));
      if (!adult) add(t.pNaming, [p(fill(t.naming, { letter, nak: L.nak[c.moon.nak], pada: c.moon.pada, all: L.syl[c.moon.nak].join(', '), no: [1, 2, 9, 5, 3, 6, 8, 4, 7][lucky] })), p(t.namingTip), p(t.kidRemedy)]);
    }
  }

  // =============== PREMIUM+ ===============
  if (rank >= 2) {
    add(t.pDiv, [chartBlock(t.c10, c.vg[10].signs, c.vg[10].asc), chartBlock(t.c7, c.vg[7].signs, c.vg[7].asc), chartBlock(t.c12, c.vg[12].signs, c.vg[12].asc), chartBlock(t.c3, c.vg[3].signs, c.vg[3].asc), p(t.divNote)]);
    for (let i = 0; i < 12; i += 2) {
      const a = houseLines(i + 1), b = houseLines(i + 2);
      add(`${hn(i + 1)} & ${hn(i + 2)}`, [h(`${hn(i + 1)} · ${L.bhava[i]} – ${ar(i + 1)}`), p(a.lines.join(' ')), call(lvl(a.score) === 2 ? 'good' : lvl(a.score) === 1 ? 'info' : 'warn', t.verdictTitle[lvl(a.score)], t.hVerdict[lvl(a.score)]),
        h(`${hn(i + 2)} · ${L.bhava[i + 1]} – ${ar(i + 2)}`), p(b.lines.join(' ')), call(lvl(b.score) === 2 ? 'good' : lvl(b.score) === 1 ? 'info' : 'warn', t.verdictTitle[lvl(b.score)], t.hVerdict[lvl(b.score)])]);
    }
    const mds = c.tl.mds.filter((m) => (m.start - c.birthMs) / YEAR_MS < 100);
    for (let i = 0; i < mds.length; i += 3) {
      add(`${t.pAntar} ${i / 3 + 1}`, mds.slice(i, i + 3).flatMap((m) => [h(`${nm(m.lord)} ${t.md} (${dt(Math.max(m.start, c.birthMs))} – ${dt(m.end)})`), table([t.ad, t.from, t.to], m.ads.map((a) => [nm(a.lord), dt(Math.max(a.start, c.birthMs)), dt(a.end)]))]));
    }
    // 25-year forecast
    const y0 = adult ? new Date(c.today).getUTCFullYear() : c.y;
    const yrs = Array.from({ length: 25 }, (_, k) => forecastYear(c, y0 + k));
    const cardsFor = (f) => {
      const per = f.periods.map((q) => `${nm(q.md)}–${nm(q.ad)} (${dt(q.from)} – ${dt(q.to)})`).join(' → ');
      const dom = f.dom, ph = P[dom.md];
      const area = f.areas.map((a) => t.fc[a][f.levels[a]]).join(' ');
      const tr = [t.jupT[[2, 5, 7, 9, 11].includes(f.jup) ? 0 : [6, 8, 12].includes(f.jup) ? 2 : 1], [12, 1, 2].includes(f.sat) ? t.satT[2] : [3, 6, 11].includes(f.sat) ? t.satT[0] : [4, 8].includes(f.sat) ? t.satT[3] : t.satT[1]].join(' ');
      return {
        title: `${f.year} · ${fill(t.ageN, { n: f.age })}`, stars: f.stars, per,
        chips: f.areas.map((a) => ({ label: t.areaName[a], level: f.levels[a] })),
        text: `${fill(t.fcTheme, { md: nm(dom.md), ad: nm(dom.ad), gift: L.gift[dom.ad] })} ${area} ${tr} ${fill(t.fcTip, { mantra: L.rem[dom.ad].mantra, day: L.weekday[[0, 1, 2, 3, 4, 5, 6, 6, 2][dom.ad]] })}`,
      };
    };
    const cards = yrs.map(cardsFor);
    for (let i = 0; i < cards.length; i += 3) {
      const end = i + 3 >= 22 && i + 3 < 25 ? 25 : Math.min(i + 3, 25);
      if (i + 3 >= 22 && i > 21) break;
      add(`${t.pForecast} ${yrs[i].year}–${yrs[end - 1].year}`, [i === 0 ? p(t.fcIntro) : null, { t: 'cards', items: cards.slice(i, end) }].filter(Boolean));
      if (end === 25) break;
    }
    // transits
    const now = c.today, jt = c.gochar.jup.filter((g) => g.ms > now - 365 * 86400000 && g.ms < now + 15 * YEAR_MS), st = c.gochar.sat.filter((g) => g.ms > now - 365 * 86400000 && g.ms < now + 30 * YEAR_MS);
    const tr = (arr, fn) => table([t.sign, t.from, t.house + ' (' + t.fromMoon + ')', t.effect], arr.map((g) => [sg(g.sign), dt(g.ms), hn(((g.sign - c.moon.sign + 12) % 12) + 1), fn(((g.sign - c.moon.sign + 12) % 12) + 1)]));
    add(t.pTransit, [p(t.transitIntro), h(`${nm(4)} (${t.gochar})`), tr(jt, (x) => t.jupT[[2, 5, 7, 9, 11].includes(x) ? 0 : [6, 8, 12].includes(x) ? 2 : 1]), h(`${nm(6)} (${t.gochar})`), tr(st, (x) => ([12, 1, 2].includes(x) ? t.satT[2] : [3, 6, 11].includes(x) ? t.satT[0] : [4, 8].includes(x) ? t.satT[3] : t.satT[1])),
      h(t.dSade), table([t.from, t.to], ss.map((x) => [dt(x.start), dt(x.end)])), p(t.ssNote)]);
  }
  add(t.pDisc, [p(t.disclaimer), p(fill(t.contact, { brand }))]);
  return { lang, tier, adult, name: c.name, brand, pages, labels: { page: t.page, of: t.of } };
}
