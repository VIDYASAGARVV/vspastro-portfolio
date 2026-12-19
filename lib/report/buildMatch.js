import { SIGN_LORD, YEAR_MS } from '../astro/chart.js';
import { getPack } from '../i18n/index.js';
import { fill } from './build.js';

const pad = (n) => String(n).padStart(2, '0');

export function buildMatch(m, { lang = 'en', mode = 'birth', brand = 'VSP Astrology', style = 'south', now = Date.now() } = {}) {
  const L = getPack(lang), M = L.match, t = L.t, { boy, girl } = m;
  const nm = (i) => L.planet[i], sg = (s) => L.sign[s], hn = (n) => fill(t.hn, { n });
  const dt = (ms, tz = 5.5) => { const x = new Date(ms + tz * 3600000); return `${pad(x.getUTCDate())}/${pad(x.getUTCMonth() + 1)}/${x.getUTCFullYear()}`; };
  const gl = M.groom.toLowerCase(), bl = M.bride.toLowerCase();
  const star = (p) => `${L.nak[p.nak]} (${t.pada} ${p.pada})`;
  const p = (text) => ({ t: 'p', text }), h = (text) => ({ t: 'h', text }), call = (tone, title, text) => ({ t: 'call', tone, title, text });
  const table = (head, rows) => ({ t: 'table', head, rows }), bl_ = (items) => ({ t: 'ul', items });
  const pages = [], add = (title, blocks) => pages.push({ title, blocks });
  const lvlTone = ['warn', 'info', 'good', 'good'][m.level];
  const finalTxt = fill(M.final, { score: m.total, adj: m.adjusted, por: m.porScore, verdict: M.verdictText[m.level] });

  const summary = { score: m.total, adj: m.adjusted, por: m.porScore, level: m.level, title: M.verdictTitle[m.level], text: M.verdictText[m.level], boy: star(boy), girl: star(girl), boyName: boy.name, girlName: girl.name };

  // cover
  const rows = [[M.groom, boy.name], [M.bride, girl.name], [`${M.groom} · ${M.attr.nakshatra}`, star(boy)], [`${M.bride} · ${M.attr.nakshatra}`, star(girl)], [M.scoreL, `${m.total} / 36`], [M.adjL, `${m.adjusted} / 36`], [M.porL, `${m.porScore} / 10`]];
  pages.push({ type: 'cover', title: M.reportTitle, blocks: [], cover: { heading: M.reportTitle, name: `${boy.name}  &  ${girl.name}`, plan: M.verdictTitle[m.level], prepared: fill(t.prepared, { date: dt(now) }), brand, rows } });

  // details
  const cb = boy.chart, cg = girl.chart;
  const dRows = [[M.name === undefined ? '' : M.name, boy.name, girl.name]];
  const row = (k, a, b) => dRows.push([k, a, b]);
  if (cb && cg) { row(M.attr.dob, `${pad(cb.d)}/${pad(cb.m)}/${cb.y} ${pad(cb.hh)}:${pad(cb.mm)}`, `${pad(cg.d)}/${pad(cg.m)}/${cg.y} ${pad(cg.hh)}:${pad(cg.mm)}`); row(M.attr.place, cb.place, cg.place); row(M.attr.lagna, sg(cb.lagnaSign), sg(cg.lagnaSign)); }
  row(M.attr.moonSign, sg(boy.rasi), sg(girl.rasi)); row(M.attr.nakshatra, star(boy), star(girl));
  row(M.attr.nameLetter, L.syl[boy.nak][boy.pada - 1], L.syl[girl.nak][girl.pada - 1]);
  row(M.attr.lord, nm(boy.lord), nm(girl.lord)); row(M.attr.varna, L.varna[boy.varna], L.varna[girl.varna]); row(M.attr.vashya, L.vashya[boy.vashya], L.vashya[girl.vashya]);
  row(M.attr.yoni, L.yoni[boy.yoni], L.yoni[girl.yoni]); row(M.attr.gana, L.gana[boy.gana], L.gana[girl.gana]); row(M.attr.nadi, L.nadi[boy.nadi], L.nadi[girl.nadi]); row(M.attr.rajju, M.rajjuName[boy.rajju], M.rajjuName[girl.rajju]);
  dRows[0] = [t.name, boy.name, girl.name];
  add(M.pDetails, [table([M.cols.detail, M.cols.groom, M.cols.bride], dRows), p(M.basis[mode])]);

  // ashtakoota
  const attr = { varna: (k) => [L.varna[k.b], L.varna[k.g]], vashya: (k) => [L.vashya[k.b], L.vashya[k.g]], tara: (k) => [L.nak[k.b], L.nak[k.g]], yoni: (k) => [L.yoni[k.b], L.yoni[k.g]], maitri: (k) => [nm(k.b), nm(k.g)], gana: (k) => [L.gana[k.b], L.gana[k.g]], bhakoot: (k) => [sg(k.b), sg(k.g)], nadi: (k) => [L.nadi[k.b], L.nadi[k.g]] };
  const kr = m.koota.map((k) => { const [a, b] = attr[k.id](k); return [M.kName[k.id], k.max, a, b, k.score, M.kMean[k.id]]; });
  kr.push([`${M.scoreL}`, 36, '', '', m.total, '']);
  add(M.pKoota, [table([M.cols.koota, M.cols.max, M.cols.groom, M.cols.bride, M.cols.got, M.cols.meaning], kr),
    call(lvlTone, `${M.verdictTitle[m.level]} · ${m.total}/36`, finalTxt)]);

  // poruthams
  add(M.pPor, [table([M.cols.porutham, M.cols.result, M.cols.meaning], m.por.map((x) => [M.pName[x.id], M.res[x.r], M.pMean[x.id]])),
    call(m.porScore >= 6 ? 'good' : m.porScore >= 5 ? 'info' : 'warn', `${M.porL}: ${m.porScore} ${M.outTen}`, M.verdictText[m.level])]);

  // doshas
  const D = [];
  D.push(m.nadiDosha ? call(m.nadiCancel.length ? 'info' : 'warn', M.dTitles.nadi, fill(M.nadiYes, { nadi: L.nadi[boy.nadi] }) + (m.nadiCancel.length ? ' ' + fill(M.nadiCancel, { why: m.nadiCancel.map((i) => M.nadiWhy[i]).join('; ') }) : ' ' + M.nadiRem)) : call('good', M.dTitles.nadi, M.nadiNo));
  D.push(m.bhDosha ? call(m.bhCancel !== null ? 'info' : 'warn', M.dTitles.bhakoot, fill(M.bhYes, { pos: M.bhPos[m.bhPos] }) + (m.bhCancel !== null ? ' ' + fill(M.bhCancel, { why: M.bhWhy[m.bhCancel] }) : ' ' + M.bhRem)) : call('good', M.dTitles.bhakoot, M.bhNo));
  D.push(m.ganaDosha ? call('warn', M.dTitles.gana, fill(M.ganaBad, { bg: L.gana[boy.gana], gg: L.gana[girl.gana] })) : call('good', M.dTitles.gana, fill(M.ganaOk, { bg: L.gana[boy.gana], gg: L.gana[girl.gana] })));
  D.push(boy.rajju === girl.rajju ? call('warn', M.dTitles.rajju, fill(M.rajjuBad, { r: M.rajjuName[boy.rajju] })) : call('good', M.dTitles.rajju, M.rajjuOk));
  D.push(m.vedha ? call('warn', M.dTitles.vedha, M.vedhaBad) : call('good', M.dTitles.vedha, M.vedhaOk));
  const mg = m.mangal;
  if (!mg) D.push(call('info', M.dTitles.mangal, M.mangalNA));
  else {
    const who = mg.who === 'boy' ? gl : bl, list = (mg.who === 'boy' ? mg.bc : mg.gc).map((k) => t.mcancel[k]).join(', ');
    D.push(mg.status === 'both' ? call('info', M.dTitles.mangal, fill(M.mangalBoth, { bl: L.lvl3[mg.bl - 1], gl: L.lvl3[mg.gl - 1] }))
      : mg.status === 'none' ? call('good', M.dTitles.mangal, M.mangalNone)
      : mg.status === 'mitigated' ? call('info', M.dTitles.mangal, fill(M.mangalMit, { who, list }))
      : call('warn', M.dTitles.mangal, fill(M.mangalOne, { who }) + ' ' + t.remPrefix + ' ' + M.mangalRem));
  }
  add(M.pDosha, D);

  // charts & timing (birth mode)
  if (cb && cg) {
    const cells = (c) => { const out = Array.from({ length: 12 }, () => []); out[c.lagnaSign].push(t.asc); c.P.forEach((x, i) => out[x.sign].push(L.pAbbr[i] + (x.retro && i < 7 ? '*' : ''))); return out; };
    const ch = (c, who) => ({ t: 'chart', title: `${who}: ${c.name} – ${t.cRasi}`, style, asc: c.lagnaSign, cells: cells(c), signNames: L.sign });
    const sev = (c, who, g) => {
      const lord = SIGN_LORD[(c.lagnaSign + 6) % 12], pl = c.P[lord], kar = c.P[g === 'f' ? 4 : 5];
      const s = pl.str + kar.str * 0.5, lv = s >= 2.5 ? 2 : s >= 0.8 ? 1 : 0;
      return fill(M.seventh, { who, lvl: M.lvl[lv], lord: nm(lord), h: hn(pl.house) });
    };
    add(M.pCharts, [ch(cb, M.groom), ch(cg, M.bride), p(t.chartNote), p(sev(cb, M.groom, 'm')), p(sev(cg, M.bride, 'f'))]);
    const win = (c, g) => {
      const lord = SIGN_LORD[(c.lagnaSign + 6) % 12], S = new Set([lord, g === 'f' ? 4 : 5, 4, SIGN_LORD[(c.lagnaSign + 1) % 12]]), out = [];
      const from = Math.max(now, c.birthMs + 20 * YEAR_MS);
      c.tl.mds.forEach((md) => md.ads.forEach((ad) => { const a0 = (ad.start - c.birthMs) / YEAR_MS; if (ad.end > from && a0 <= 45 && S.has(ad.lord) && (S.has(md.lord) || [3, 4, 5].includes(md.lord))) out.push(`${dt(Math.max(ad.start, from), c.tz)} – ${dt(ad.end, c.tz)} (${nm(md.lord)}–${nm(ad.lord)})`); }));
      return out.slice(0, 3);
    };
    const tb = [], wb = win(cb, 'm'), wg = win(cg, 'f');
    tb.push(h(fill(M.windows, { who: boy.name }).replace(/:$/, ':'))); tb.push(wb.length ? bl_(wb) : p(fill(M.noWindows, { who: boy.name })));
    tb.push(h(fill(M.windows, { who: girl.name }))); tb.push(wg.length ? bl_(wg) : p(fill(M.noWindows, { who: girl.name })));
    add(M.pTiming, tb);
  }

  // verdict
  const rem = [];
  if (m.nadiDosha && !m.nadiCancel.length) rem.push(M.nadiRem);
  if (m.bhDosha && m.bhCancel === null) rem.push(M.bhRem);
  if (mg && mg.status === 'one') rem.push(M.mangalRem);
  const V = [call(lvlTone, M.verdictTitle[m.level], finalTxt)];
  if (m.major) V.push(p(M.majorNote));
  if (m.nadiDosha && !m.nadiCancel.length) V.push(p(M.nadiNote));
  if (mg && mg.status === 'one') V.push(p(M.mangalNote));
  if (rem.length) { V.push(h(t.remedyH)); V.push(bl_(rem)); }
  V.push(h(M.guidanceH)); V.push(bl_(M.guidance)); V.push(p(M.disclaimer)); V.push(p(fill(t.contact, { brand })));
  add(M.pVerdict, V);
  return { summary, report: { lang, tier: 'match', adult: true, name: `${boy.name} & ${girl.name}`, brand, pages, labels: { page: t.page, of: t.of } } };
}
