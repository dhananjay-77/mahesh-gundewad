# Advocate Mahesh Gundewad

A static English and Marathi legal portfolio. Next.js App Router builds complete HTML pages with TypeScript, Tailwind CSS and locally hosted fonts. The site ships as plain files. Browsers handle search, category selection, the mobile menu, print, sharing and the gallery.

## Local setup

Use Node.js 24 and pnpm 11.25.0. The lockfile is pnpm-lock.yaml.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000/ or http://localhost:3000/mr/. No account, database, keys or environment file are required. Development uses Next.js locally. Stop development before building the same checkout.

## Production export

```sh
pnpm lint
pnpm typecheck
npm run build
pnpm dlx http-server out -p 3000 -a 127.0.0.1 -c-1
```

Open the local URL in a browser. In a second terminal run `pnpm check` with Google Chrome installed. See [testing](TESTING.md). The preview command is for local testing only. Serve the contents of out/ on any static host supporting directory indexes and 404.html. Do not use next start. Rebuild on the production host so the canonical URLs reflect the real destination.

## Files

- app/[[...segments]] contains the static route generator, language-aware root layout and metadata.
- app/global-not-found.tsx, app/manifest.ts, app/sitemap.ts and app/robots.ts generate the error document and discovery files.
- components/ holds shared presentation, SVG artwork, client interactions and search.
- src/data/ holds the profile, contact details, milestones, practice areas, gallery, notices and site settings.
- src/content/articles/ holds paired English and Marathi Markdown guides. lib/articles.ts reads them during generation. lib/catalog.ts enumerates valid pages.
- public/images/ contains the original still life and responsive variants, social graphic and icons. public/fonts/ includes a Noto Sans Devanagari subset and licence. public/documents/ contains the two static profile PDFs.

[Content editing](CONTENT-UPDATE-GUIDE.md) · [SEO setup](SEO-SETUP.md) · [Vercel deployment](DEPLOYMENT.md)

## Editorial review

The original portrait, credentials, professional events, practice subjects and contact details were not supplied. The monogram is the portrait fallback. Empty professional pages have neutral notices. Confirm the name spelling, translations, PDFs, notices, editorial guides and applicable professional requirements with the advocate before public launch. The preview is not a compliance certification.
