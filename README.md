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

## v3 additions
- **/rashi-phalalu** — Weekly & monthly Rashi Phalalu for all 12 Moon signs, computed from live planetary transits (Gochar); previous/next week & month; astrologer bio on the side. Telugu / English / Hindi.
- **/matching** — Marriage matching (Vivaha Ponthana): Ashtakoota 36 gunas + 10 Poruthams (Dasa Koota), Nadi/Bhakoot/Gana/Rajju/Vedha, Mangal dosha comparison and marriage timing. Three methods: by birth details (DOB+time+place), by names (first letter -> nakshatra/pada) or by nakshatra & pada. Free score summary; the full report + PDF unlocks after a Rs.20 UPI payment.
- **Home page**: Tools section (horoscope / matching / rashi phalalu), astrologer bio with WhatsApp & call buttons.
- **Print/PDF fix**: reports now flow continuously (no half-empty pages), with page numbers. Real A4 page counts in a test render: Premium+ about 46, baby Premium+ about 41, Premium about 26, Basic about 8.

### Set these in `lib/site-config.js`
- `payment.upiId` (your real UPI ID), `payment.payeeName`, `payment.matchPrice` (Rs.20), `payment.unlockCode`
- `bio.photo` (e.g. `/guruji.jpg`, put the file in `public/`); bio texts are in `lib/i18n/site.js` -> `bio`

### About the UPI payment
The page shows a UPI QR + UPI ID and asks for the 12-digit UPI reference (UTR). **It does not verify the payment automatically** (a static site cannot). Check your bank/UPI app for the payment, or use the unlock code flow (customer sends a screenshot on WhatsApp, you reply with the code). For automatic verification, add Razorpay / Cashfree with a small server function.
