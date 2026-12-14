# Static export verification · 14 December 2026

## Executed checks

Windows, Node 24.24, pnpm 11.25, npm 11.21 and local headless Chrome. The npm CLI was invoked with pnpm dlx npm@11 because npm was unavailable on the host PATH.

- npm run lint and npm run typecheck completed successfully. npm run build completed with only static and statically generated routes. The application does not need next start.
- Served out/ via http-server on loopback port 3000. Ran node scripts/check.mjs against the files. All 30 sitemap URLs loaded successfully, including both languages, two translated guides and education, experience and gallery pages.
- Confirmed HTTP status, internal anchor destinations, hashes, referenced downloads and discovery assets, HTML language, one H1 per page, unique titles and descriptions, canonical URLs and three language alternate entries. Parsed JSON-LD and checked for expected graph types. These are structural checks, not certification by a search engine.
- Checked document width at 320, 390, 768, 1160 and 1440 pixels for each URL. No horizontal overflow was detected. No page errors, console errors or failed resource requests were observed on the final browser run. Missing URLs and removed application routes returned the custom 404.
- Exercised mobile navigation, language switching, search, filtering, reset, article navigation and table of contents. Checked the intro, scales and line animations with and without reduced motion.
- Ran axe-core WCAG 2.0 and 2.1 A and AA scans on the English and Marathi homepages, English profile, resources, insights index and India Code article. No violations were reported in that sample. This is not a full accessibility assessment.

## Performance

A default mobile Lighthouse 13.8 run against the final gzip-compressed static homepage served locally with serve on port 3200 measured performance 100, accessibility 100, best practices 100 and SEO 69. LCP was 1.745 seconds, CLS 0.000043 and total blocking time 44.5 ms. Earlier uncompressed testing before font and preload changes scored 89 for performance. Delivery conditions affect results. Local robots and page-level indexing blocks caused the crawlability failure. A production SEO score of 100 has not been verified.

## Limitations

Field INP requires real user data and was not measured. Production hosting, GitHub integration, Search Console, Bing, physical devices, screen readers, Safari and Firefox were not tested. External destination availability and legal accuracy require ongoing review. The empty gallery, unlisted practice areas, missing contact fields and empty timeline were tested in their supplied state. No professional credentials or images were added to simulate real content.
