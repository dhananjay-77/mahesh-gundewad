import { cache } from "react";
import { notFound } from "next/navigation";
import { origin, name as fullName } from "@/src/data/site-config";
import { pages, Page, path, site as s, Lang, routes, Site } from "./content";
export function entries(s: Site, p: Page) {
  return (
    p === "insights" ? s.articles : p === "practice-areas" ? s.areas : []
  ).filter((x) => x.published);
}
export const resolve = cache(async (key: string) => {
  const parts = key.split("/").filter(Boolean);
  const lang: Lang = parts[0] === "mr" ? "mr" : "en";
  if (lang === "mr") parts.shift();
  const page = (parts[0] || "home") as Page,
    slug = parts[1];

  if (!pages.includes(page) || parts[0] === "home" || parts.length > 2)
    notFound();
  const item = entries(s, page).find((x) => x.slug === slug);
  if (slug && !item) notFound();
  const url = (l: Lang) => origin + path(l, page, slug);
  const title = item?.title[lang] || routes[page][lang];
  const name = fullName[lang];
  return { lang, page, s, slug, item, url, title, name };
});

export function staticRoutes() {
  return pages.flatMap((page) =>
    ["", ...entries(s, page).map((x) => x.slug)].flatMap((slug) =>
      (["en", "mr"] as const).map((l) => ({
        segments: path(l, page, slug).split("/").filter(Boolean),
      })),
    ),
  );
}
