import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { Bilingual } from "@/src/data/shared";
type Metadata = {
  published: boolean;
  title: Bilingual;
  summary: Bilingual;
  author: Bilingual;
  category: Bilingual;
  publishedOn: string;
  updatedOn: string;
  sources: { title: Bilingual; url: string }[];
};
const directory = join(process.cwd(), "src/content/articles");
function sections(md: string) {
  const result = md
    .trim()
    .split(/^## /m)
    .slice(1)
    .map((chunk) => {
      const [heading, ...lines] = chunk.trim().split("\n");
      return { heading, body: lines.join("\n").trim() };
    });
  if (!result.length || result.some((x) => !x.heading || !x.body))
    throw Error("Each language requires ## headings and paragraphs");
  return result;
}
export const articles = readdirSync(directory)
  .filter((file) => file.endsWith(".md"))
  .sort()
  .flatMap((file) => {
    const slug = file.slice(0, -3);
    const raw = readFileSync(join(directory, file), "utf8").replaceAll(
      "\r",
      "",
    );
    const [, header, markdown] = raw.split(/^---\s*$/m);
    const meta: Metadata = JSON.parse(header);
    if (meta.published !== true) return [];
    const [, en, mr] = markdown.split(/^# (?:en|mr)\s*$/m);
    if (
      !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ||
      !markdown.trimStart().startsWith("# en\n") ||
      !mr ||
      !meta.sources.length ||
      meta.sources.some((x) => new URL(x.url).protocol !== "https:") ||
      [
        meta.author,
        meta.title,
        meta.summary,
        meta.category,
        ...meta.sources.map((x) => x.title),
      ].some((x) => !x.en.trim() || !x.mr.trim()) ||
      [meta.publishedOn, meta.updatedOn].some(
        (d) => new Date(d).toISOString().slice(0, 10) !== d,
      ) ||
      meta.updatedOn < meta.publishedOn
    )
      throw Error("Review article metadata and translations in " + file);
    return [
      {
        ...meta,
        slug,
        body: { en, mr },
        sections: { en: sections(en), mr: sections(mr) },
      },
    ];
  });
