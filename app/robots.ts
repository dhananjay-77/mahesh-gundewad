import { origin, indexable } from "@/src/data/site-config";
export const dynamic = "force-static";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      ...(indexable ? { allow: "/" } : { disallow: "/" }),
    },
    sitemap: origin + "/sitemap.xml",
  };
}
