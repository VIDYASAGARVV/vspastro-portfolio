# VSP Astrology — Next.js (v2: Horoscope Report + 3 languages)

Next.js 14 (App Router) + Tailwind CSS. Home page SPA + `/horoscope` report generator (runs fully in the browser, no server needed — works on Netlify static hosting).

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## What's new in v2
- **Languages:** Telugu / English / Hindi — switcher in the top bar (site + report). Choice is remembered.
- **/horoscope**: birth form (name, gender, DOB, time, place → lat/long/timezone auto from built-in city list or online search) → report.
- **Age rule:** age 18+ → full horoscope with all life categories; under 18 → **Baby Horoscope** (naming letters, child health/education, **Balarishta analysis**, age-wise forecast).
- **Plans (like ClickAstro):** Basic (free, ~10 pages) · Premium (~30 pages) · Premium+ (50+ pages incl. 25-year forecast, house-wise, antardasha tables, divisional charts, transits).
- Report top: birth details, Lagna, Moon sign, Nakshatra, Pada, name letter, tithi/yoga/karana, sunrise/sunset, Avakahada (varna, vashya, yoni, gana, nadi, paya…), lucky number/colour/day.
- Charts: South-Indian & North-Indian (Rasi, Navamsa, Chandra, D10, D7, D12, D3), planet table, bhava table.
- Doshas: Mangal, Kalasarpa, Pitru, Guru-Chandala, Grahan, Shrapit, Gandmool, Sade Sati, **Balarishta** (rules + protective factors + sensitive dasha periods + remedies).
- **PDF:** "Download PDF / Print" → choose *Save as PDF* (A4 print styles included).

## Edit your settings — `lib/site-config.js`
- `whatsappNumber`, phone, email, socials
- `report.prices` (Premium / Premium+ price and MRP; % OFF is calculated)
- `report.openAccess`: `true` = everyone can generate every plan; `false` = Premium plans need `report.unlockCode` (share it after payment). This is a client-side check, not a real paywall.

## Content
- Report wording lives in `lib/i18n/en.js`, `te.js`, `hi.js` (same structure in all three). Review/edit with your astrologer.
- Home page wording: `lib/i18n/site.js`.
- Calculation engine: `lib/astro/` (ephemeris, chart, yogas, doshas, Balarishta, dasha, forecast). Report assembly: `lib/report/build.js`.

## Method / accuracy
Lahiri ayanamsa, mean Rahu/Ketu, whole-sign houses, Vimshottari dasha (365.25-day year). Planet positions come from a built-in dependency-free ephemeris (~0.02–0.1°). Births very close to a sign/nakshatra boundary should be cross-checked with Swiss Ephemeris.
Predictions are rule-based templates — have an astrologer review before selling.
