import en from './en.js';
import te from './te.js';
import hi from './hi.js';
import en2 from './en2.js';
import te2 from './te2.js';
import hi2 from './hi2.js';

const packs = { en: { ...en, ...en2 }, te: { ...te, ...te2 }, hi: { ...hi, ...hi2 } };
export const LANGS = [
  { code: 'te', short: 'తె', label: 'తెలుగు' },
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'hi', short: 'हि', label: 'हिन्दी' },
];
export const getPack = (code) => packs[code] || packs.en;
