# Search setup

## Production origin

Set domain in src/data/site-config.ts to the verified HTTPS origin with no trailing path, or let the build use [Vercel's production hostname](https://vercel.com/docs/environment-variables/system-environment-variables). This project never uses a per-branch deployment URL for canonical links. Without either value it builds an unindexed localhost preview. Vercel preview deployments also block indexing. A production build with an HTTPS origin enables indexing. These settings do not protect confidential files.

Run a fresh build after changing domains. Inspect out/robots.txt, out/sitemap.xml, canonical, hreflang, Open Graph URLs, Twitter cards and JSON-LD in the actual deployed HTML. The public logo is /icon.svg and the social graphic is /images/social.jpg. If configured, a portrait is linked in Person data. Ensure the approved file loads directly. Set a single preferred domain and redirect aliases through the host.

## Verification

1. Add the final URL-prefix property in [Google Search Console](https://support.google.com/webmasters/answer/9008080) or use DNS verification for a domain property.
2. For HTML tag verification, paste only the content token into verification.google in site-config.ts. Add the site in [Bing Webmaster Tools](https://www.bing.com/webmasters/) and use verification.bing for the msvalidate.01 content token. These public tokens are optional. Never insert passwords or API secrets.
3. Rebuild and deploy. Check the homepage source on the production domain before clicking Verify. Retain the tags.
4. Submit /sitemap.xml to both services. Check examples of English and Marathi profiles and article URLs, along with excluded drafts and invalid URLs. Review [Google Rich Results Test](https://search.google.com/test/rich-results) and [Schema.org Validator](https://validator.schema.org/) results after launch.
5. Use Search Console to monitor actual branded queries and Core Web Vitals. Ranking, indexing and rich result display depend on the search engine.

Each article inherits metadata from its localized title and summary. Change other page descriptions in site-config.ts. Keep URLs stable when editing titles. Set host redirects for retired slugs when a genuine replacement exists.
