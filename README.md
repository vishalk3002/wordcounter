# WordCounter — Astro V1

A static Astro website with a browser-based word counter, supporting writing guides and starter information pages.

## Run locally
Requires a current Node.js LTS release.

```bash
npm install
npm run dev
```

Open the local URL printed by Astro (usually http://localhost:4321).

## Validate and build

```bash
npm run check
npm run build
npm run preview
```

## Before publishing
1. Choose and register your real domain.
2. Replace `https://YOUR-DOMAIN.com` in `astro.config.mjs`, `src/config.ts` and `public/robots.txt`.
3. Replace `hello@YOUR-DOMAIN.com` in `src/config.ts` with an email you monitor.
4. Review and customise the Privacy Policy and Terms for your actual hosting, analytics, ads, consent tools, business and jurisdiction. These are starter templates, not legal advice.
5. Add a Google-certified consent management platform integrated with IAB TCF if serving personalised ads to users in the EEA, UK or Switzerland.
6. Do not add AdSense code until your site is approved and the required privacy/consent setup is ready.
7. Test word counts, Unicode, emoji, punctuation, blank input, clipboard permissions, keyboard access and mobile layouts.
8. Add your domain to Google Search Console and submit the sitemap.
9. Publish useful, original content and review all pages before applying for AdSense.

## Architecture
- Astro generates static pages.
- JavaScript counts text in the visitor's browser.
- No API, backend, database or sign-up system.
- Text is not uploaded to a server for counting.

## Known limitations
- Sentence counting is heuristic; abbreviations, decimals, initials and non-English punctuation can produce different results.
- Word tokenization treats sequences of Unicode letters/numbers as words and allows internal apostrophes/hyphens. Other tools may use different conventions.
- Frequency analysis ignores a small set of common English words. It is not grammar checking, plagiarism detection or AI detection.
- Privacy Policy and Terms must be customised to your actual implementation.
# wordcounter
