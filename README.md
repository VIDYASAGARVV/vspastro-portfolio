# VSP Astrology — Next.js Single Page App

VSP జ్యోతిష్యం కోసం తయారు చేసిన సింగిల్ పేజీ వెబ్ యాప్ (Next.js + Tailwind CSS).

## ఏం ఉంది ఇందులో (What's included)

- Navbar (desktop) — Home, About, Services, Reviews, Contact లింకులతో
- Banner / Hero section — Rasi chart signature graphic తో
- About Us section
- Our Services — ప్రతి సేవ ఒక జాతక భావం (house) కి అనుసంధానం చేయబడింది
- Client Reviews section
- Floating WhatsApp button — నొక్కగానే `wa.me` URL ఓపెన్ అవుతుంది, prefilled మెసేజ్‌తో
- Footer — కాంటాక్ట్ వివరాలు, సోషల్ లింకులు
- Mobile Bottom Navigation — app లాగా bottom icons (Home / About / Services / Reviews / Contact), scroll చేస్తే active icon మారుతుంది

## Run చేయడం ఎలా (How to run locally)

```bash
npm install
npm run dev
```

అప్పుడు బ్రౌజర్‌లో తెరవండి: http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## మీ వివరాలు మార్చుకోవడం (Editing your business details)

అన్ని కాంటాక్ట్ వివరాలు ఒకే చోట ఉన్నాయి — `lib/site-config.js` ఫైల్ ఓపెన్ చేసి మార్చండి:

- `whatsappNumber` — మీ WhatsApp నంబర్ (country code తో, `+` లేకుండా), ఉదా: `919876543210`
- `whatsappDefaultMessage` — WhatsApp బటన్ నొక్కినప్పుడు వచ్చే default మెసేజ్
- `phoneDisplay` / `phoneHref` — కాల్ బటన్ నంబర్
- `email`, `address`, `socials` — footer లో కనిపించే వివరాలు

## కంటెంట్ మార్చడం (Editing content)

- `components/Hero.jsx` — headline, subtext, stats
- `components/About.jsx` — మీ గురించి వివరణ
- `components/Services.jsx` — `SERVICES` array లో సేవలు
- `components/Reviews.jsx` — `REVIEWS` array లో క్లయింట్ అభిప్రాయాలు
- `components/Footer.jsx` — quick links, socials

## Tech stack

- Next.js 14 (App Router)
- Tailwind CSS
- lucide-react (icons)
- next/font (Fraunces, Inter, Noto Sans Telugu, Tiro Telugu, JetBrains Mono)

## గమనిక (Note)

`node_modules` folder ఇందులో లేదు (సైజ్ తగ్గించడానికి) — పైన చెప్పినట్టు `npm install` రన్ చేయాల్సి ఉంటుంది, అప్పుడు అన్ని packages డౌన్‌లోడ్ అవుతాయి.
