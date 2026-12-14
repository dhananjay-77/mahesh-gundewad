import { pages, site as data, path } from "@/lib/content";
import { entries } from "@/lib/catalog";
import { origin } from "@/src/data/site-config";
export const dynamic = "force-static";
export default async function sitemap() {
  return pages.flatMap((p) =>
    ["", ...entries(data, p).map((i) => i.slug)].flatMap((slug) => {
      const languages = {
        en: origin + path("en", p, slug),
        mr: origin + path("mr", p, slug),
      };
      return Object.values(languages).map((url) => ({
        url,
        alternates: { languages },
      }));
    }),
  );
}
