import { SIGN_LORD } from '../astro/chart.js';
import { getPack } from '../i18n/index.js';
import { istDate } from '../astro/rashi.js';
import { fill } from './build.js';

export function rashiTexts(fc, lang) {
  const L = getPack(lang), R = L.rashi, t = L.t, DAY = [0, 1, 2, 3, 4, 5, 6, 6, 2], NUM = [1, 2, 9, 5, 3, 6, 8, 4, 7];
  const signs = fc.signs.map((s) => {
    const lord = SIGN_LORD[s.sign];
    return {
      sign: s.sign, name: L.sign[s.sign], stars: s.stars, overall: s.overall,
      intro: fill(R.intro, { sign: L.sign[s.sign], key: L.signKey[s.sign], overall: R.overall[s.overall] }),
      areas: Object.keys(R.areas).map((a) => ({ name: R.areas[a], level: s.levels[a], text: R.lvl[a][s.levels[a]] })),
      hi: s.highlights.map((x) => fill(x.good ? R.good : R.bad, { p: L.planet[x.p], h: fill(t.hn, { n: x.h }), gift: L.gift[x.p], caut: L.caut[x.p] })),
      luckyNo: NUM[lord], color: L.rem[lord].color, remedy: fill(R.remedy, { mantra: L.rem[lord].mantra, day: L.weekday[DAY[lord]] }),
    };
  });
  const events = fc.events.map((e) => e.type === 'ingress' ? fill(R.ingress, { p: L.planet[e.p], sign: L.sign[e.sign], date: istDate(e.ms) }) : e.type === 'full' ? fill(R.full, { date: istDate(e.ms) }) : fill(R.newm, { date: istDate(e.ms) }));
  return { signs, events, range: `${istDate(fc.range.start)} – ${istDate(fc.range.end)}` };
}
