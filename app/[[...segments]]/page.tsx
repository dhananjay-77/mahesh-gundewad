import { Globe } from "lucide-react";
import { resolve, staticRoutes } from "@/lib/catalog";
import {
  origin,
  indexable,
  descriptions,
  verification,
  seo,
} from "@/src/data/site-config";
import { path, pages, routes, Page } from "@/lib/content";
import { Mobile, Notice } from "@/components/actions";
import { Mark } from "@/components/brand";
import Home from "@/components/home";
import Sections from "@/components/sections";
type Props = {
  params: Promise<{ segments?: string[] }>;
};
export const dynamicParams = false;
export function generateStaticParams() {
  return staticRoutes();
}
async function context(params: Props["params"]) {
  return resolve((await params).segments?.join("/") || "");
}
export async function generateMetadata({ params }: Props) {
  const { s, page, lang: l, name, title, item, url } = await context(params);
  const heading = page === "home" ? s.seo.title[l] : title + " | " + name;
  const description = item
    ? "summary" in item
      ? item.summary[l]
      : item.body[l].slice(0, 160)
    : page === "home"
      ? s.seo.description[l]
      : descriptions[page][l];
  const allow = indexable;
  return {
    title: heading,
    description,
    robots: { index: allow, follow: indexable },
    metadataBase: new URL(origin),
    icons: { apple: "/images/mg-180.png", icon: "/icon.svg" },
    verification: {
      google: verification.google || undefined,
      other: verification.bing ? { "msvalidate.01": verification.bing } : {},
    },
    alternates: {
      canonical: url(l),
      languages: { en: url("en"), mr: url("mr"), "x-default": url("en") },
    },
    openGraph: {
      title: heading,
      description,
      url: url(l),
      locale: l + "_IN",
      images: [origin + seo.image],
      type: page === "insights" && item ? "article" : "website",
    },
    twitter: {
      card: "summary_large_image",
      title: heading,
      description,
      images: [origin + seo.image],
    },
  };
}
export default async function Public({ params }: Props) {
  const ctx = await context(params),
    { page, lang: l, name, title, item, s, url, slug } = ctx,
    mr = l === "mr",
    other = mr ? "en" : "mr";
  const link = (p: Page) => (
    <a
      key={p}
      href={path(l, p)}
      aria-current={page === p ? (item ? "location" : "page") : undefined}
    >
      {routes[p][l]}
    </a>
  );
  const nav = pages.slice(0, 7).map(link);
  const logo = (
    <a className="logo" aria-label={name} href={path(l)}>
      <Mark />
    </a>
  );
  const crumbs = [
    { name: routes.home[l], item: origin + path(l) },
    ...(page === "home"
      ? []
      : [{ name: routes[page][l], item: origin + path(l, page) }]),
    ...(item ? [{ name: title, item: url(l) }] : []),
  ];
  const personId = origin + "/#advocate";
  const structured = [
    {
      "@type": "WebSite",
      "@id": origin + "/#website",
      name,
      url: origin + "/",
      inLanguage: ["en", "mr"],
      image: origin + "/images/mg-512.png",
    },
    ...(page === "profile" || page === "about"
      ? [
          {
            "@type": "ProfilePage",
            url: url(l),
            mainEntity: { "@id": personId },
          },
        ]
      : []),
    {
      "@type": "Person",
      "@id": personId,
      alternateName: [
        "Adv. " + s.identity.name.en,
        s.identity.name.en + " Advocate",
      ],
      image: s.identity.portrait ? origin + s.identity.portrait : undefined,
      sameAs: s.social.map((x) => x.url),
      name: s.identity.name[l],
      jobTitle: s.identity.designation[l],
      url: origin + path(l),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((x, i) => ({
        "@type": "ListItem",
        position: i + 1,
        ...x,
      })),
    },
  ];
  const article =
    item && "author" in item
      ? {
          "@type": "Article",
          headline: title,
          image: origin + seo.image,
          inLanguage: l,
          author: { "@type": "Organization", name: item.author[l] },
          datePublished: item.publishedOn,
          dateModified: item.updatedOn,
          description: item.summary[l],
          url: url(l),
        }
      : null;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": article ? [...structured, article] : structured,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip" href="#main">
        {mr ? "मजकुरावर जा" : "Skip to content"}
      </a>
      <header>
        <div className="wrap bar">
          {logo}
          <nav className="desktop">{nav}</nav>
          <a
            className="lang"
            href={path(other, page, slug)}
            lang={other}
            hrefLang={other}
          >
            <Globe size={17} />
            {mr ? "English" : "मराठी"}
          </a>
          <Mobile mr={mr}>{nav}</Mobile>
        </div>
      </header>
      <main id="main" key={url(l)}>
        {page === "home" ? (
          <Home s={s} l={l} />
        ) : (
          <>
            <div className="heading">
              <div className="wrap">
                <nav aria-label={mr ? "मार्ग" : "Breadcrumb"}>
                  {link("home")} / {item && <>{link(page)} / </>}
                  {title}
                </nav>
                <h1>{title}</h1>
              </div>
            </div>
            <section className="wrap content">
              <Sections ctx={ctx} />
            </section>
          </>
        )}
      </main>
      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              {logo}
              <h3>{name}</h3>
              {s.identity.designation[l]}
              {Object.values(s.contact).map(
                (x, i) => x[l] && <div key={i}>{x[l]}</div>,
              )}
            </div>
            <div>
              {nav}
              {pages.slice(7, 10).map(link)}
            </div>
            {
              <div>
                {s.resources.slice(0, 5).map((r, i) => (
                  <a key={i} href={r.url}>
                    {r.title[l]}
                  </a>
                ))}
              </div>
            }
          </div>
          <div className="bottom">
            <span>
              © {new Date().getFullYear()} {name}
            </span>
            {pages.slice(10).map(link)}
            {s.social.map((x) => (
              <a key={x.url} href={x.url}>
                {x.label}
              </a>
            ))}
            {s.settings.credit[l]}
          </div>
        </div>
      </footer>
      {s.settings.acknowledgement && (
        <Notice text={s.legal.disclaimer[l]} mr={mr} />
      )}
    </>
  );
}
