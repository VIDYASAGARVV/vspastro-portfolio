import en from './en.js';
import te from './te.js';
import hi from './hi.js';

const packs = { en, te, hi };
export const LANGS = [
  { code: 'te', short: 'తె', label: 'తెలుగు' },
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'hi', short: 'हि', label: 'हिन्दी' },
];
export const getPack = (code) => packs[code] || en;
