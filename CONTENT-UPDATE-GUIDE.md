# Content update guide

Edit UTF-8 source files, rebuild and inspect both languages. Do not edit out/ directly. Every file under public/ is accessible by URL. Keep case material, private information, draft photographs and unapproved documents outside that directory and outside the published repository.

## Professional information

The helper pair(english, marathi) creates a bilingual value. Empty optional fields stay hidden. Supply both language values after review. Keep numbers, email addresses and proper names accurate.

| File under src/data | What to update |
| --- | --- |
| profile.ts | Name, designation, biography, portrait, enrollment, courts, memberships, philosophy, languages and document links |
| education.ts and experience.ts | Add objects with year, title and description. Use a four-digit year string and bilingual title and description. The profile combines both lists. |
| practice-areas.ts | Add subject, slug, title, body and published. Choose the exact subject key from shared.ts to get its icon. Use a unique lowercase hyphenated slug. Only confirmed entries should be published. |
| gallery.ts | Add objects with image and bilingual caption. Use a local path beginning /images/. Use approved event photos and original captions only. |
| contact.ts | Set address, phone, email, hours and correspondence using pair(). Repeat a verified number or email in both fields. The map value is a single public HTTPS URL. |
| legal-resources.ts | Check each official HTTPS link and bilingual label. Update article references separately. |
| legal.ts | Edit privacy, terms, general and confidentiality notices after review. |
| site-config.ts | Set the domain, metadata, optional verification tokens, social links, developer credit and optional disclaimer acknowledgement. Each social link has label and url. |
| shared.ts | Navigation text, language helpers, field labels and the ordered practice subject keys |

For a portrait, place an authorized optimized WebP or AVIF in public/images/ and set identity.portrait to the absolute site path, for example /images/portrait.webp. Prefer a vertical 4:4.5 crop. Strip private image metadata. No photo is generated automatically.

The two PDFs are static snapshots. When profile content changes, replace both approved PDFs in public/documents/ or clear the corresponding downloads paths. The PDF files do not regenerate automatically. Remove obsolete public files.

## Publish an article

1. Copy an existing .md file in src/content/articles/. The filename without .md becomes the URL slug. Use lowercase English letters, digits and single hyphens.
2. Keep the initial JSON object between the two --- delimiters. Set published to false until approval. Use boolean true for publication.
3. Supply title, summary, category and author in both languages. Keep bylines factual. Set publishedOn and updatedOn to real dates in YYYY-MM-DD format. List at least one verified HTTPS source with a bilingual title. Do not fabricate judgments, provisions or legal advice.
4. Keep # en first, followed by # mr. Under each language use ## section headings with plain paragraphs. This intentionally limited Markdown format treats inline HTML and formatting as text. References belong in the sources list. The section headings produce the linked table of contents.
5. Review the complete English and Marathi versions with the advocate. Check the informational disclaimer on the article. Rebuild. Published files automatically appear at /insights/slug/ and /mr/insights/slug/, in search and in the sitemap. Removing the file or unpublishing it removes the generated pages on the next clean export.

The two starter guides preserve the original editorial attribution. They do not claim authorship by the advocate. For a new professional byline, review the Article author type in app/[[...segments]]/page.tsx as well as the visible name.
