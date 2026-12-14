import { name } from "@/src/data/site-config";
export const dynamic = "force-static";
export default function manifest() {
  return {
    name: name.en,
    short_name: "MG",
    start_url: "/",
    display: "standalone" as const,
    background_color: "#F8F6F0",
    theme_color: "#0B1426",
    icons: [192, 512].map((n) => ({
      src: "/images/mg-" + n + ".png",
      sizes: n + "x" + n,
      type: "image/png",
    })),
  };
}
