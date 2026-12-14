import {
  ArrowUpRight,
  Landmark,
  Shield,
  ScrollText,
  Users,
  House,
  ShoppingBag,
  BriefcaseBusiness,
  HardHat,
  Monitor,
  Wallet,
  Files,
  Handshake,
} from "lucide-react";
import { fields, contacts, subjects, path, routes, Site } from "@/lib/content";
import { resolve } from "@/lib/catalog";
import { Portrait } from "./home";
import { Reveal, Gallery, Print } from "./actions";
const icons = [
  Landmark,
  Shield,
  ScrollText,
  Users,
  House,
  ShoppingBag,
  BriefcaseBusiness,
  HardHat,
  Monitor,
  Wallet,
  Files,
  Handshake,
];
export type Context = Awaited<ReturnType<typeof resolve>>;
import { Search } from "./search";
export default function Sections({ ctx }: { ctx: Context }) {
  const { s, page, lang: l, name, slug } = ctx,
    mr = l === "mr",
    t = (a: string, b: string) => (mr ? b : a);
  const info = (key: "profile" | "contact") => (
    <dl>
      {Object.entries(key === "profile" ? fields : contacts).map(
        ([k, label]) =>
          s[key][k]?.[l] && (
            <div key={k}>
              <dt>{label[l]}</dt>
              <dd>
                {k === "phone" || k === "email" ? (
                  <a
                    href={
                      k === "phone"
                        ? "tel:" + s[key][k][l].replace(/[^+0-9]/g, "")
                        : "mailto:" + s[key][k][l]
                    }
                  >
                    {s[key][k][l]}
                  </a>
                ) : (
                  s[key][k][l]
                )}
              </dd>
            </div>
          ),
      )}
    </dl>
  );
  const links = (items: Site["resources"]) => (
    <div className="links">
      {items.map((x, i) => (
        <a key={i} href={x.url} target="_blank" rel="noopener noreferrer">
          {x.title[l]} <ArrowUpRight size={18} />
        </a>
      ))}
    </div>
  );
  const empty = (
    <p>
      {t(
        "No entries are currently published.",
        "सध्या कोणतीही नोंद प्रकाशित केलेली नाही.",
      )}
    </p>
  );
  if (page === "education" || page === "experience")
    return (
      <>
        <h2>{name}</h2>
        {s[page].length
          ? s[page].map((x, i) => (
              <Reveal key={i}>
                <div className="milestone">
                  <strong>{x.year}</strong>
                  <h3>{x.title[l]}</h3>
                  {x.description[l]}
                </div>
              </Reveal>
            ))
          : empty}
        <a className="more" href={path(l, "profile")}>
          {routes.profile[l]} →
        </a>
      </>
    );
  if (page === "about" || page === "profile")
    return (
      <div className="split">
        <Portrait s={s} l={l} />
        <div>
          <h2>{name}</h2>
          <p>{s.identity.designation[l]}</p>
          <p>{s.identity.biography[l]}</p>
          {page === "profile" ? (
            <>
              {info("profile")}
              <div className="relatedLinks">
                {(["education", "experience", "gallery"] as const).map((p) => (
                  <a key={p} href={path(l, p)}>
                    {routes[p][l]} →
                  </a>
                ))}
              </div>
              {s.timeline.map((x, i) => (
                <Reveal key={i}>
                  <div className="milestone">
                    <strong>{x.year}</strong>
                    <h3>{x.title[l]}</h3>
                    {x.description[l]}
                  </div>
                </Reveal>
              ))}
              {s.downloads[l] && (
                <a className="btn noPrint" href={s.downloads[l]} download>
                  {t("Download profile (PDF)", "माहिती डाउनलोड करा (PDF)")}
                </a>
              )}
            </>
          ) : (
            <a className="more" href={path(l, "profile")}>
              {routes.profile[l]} →
            </a>
          )}
        </div>
      </div>
    );
  if (page === "contact")
    return (
      <>
        <h2>{name}</h2>
        <p>{s.identity.designation[l]}</p>
        {info("contact")}
        {s.settings.map && (
          <a className="more" href={s.settings.map}>
            {t("Office map", "कार्यालयाचा नकाशा")}
          </a>
        )}
        <aside>{s.legal.confidentiality[l]}</aside>
      </>
    );
  if (page === "gallery")
    return s.gallery.length ? <Gallery mr={mr} items={s.gallery} /> : empty;
  if (page === "resources")
    return (
      <>
        {links(s.resources)}
        <h2>{t("Legal glossary", "कायदेविषयक शब्द")}</h2>
        <dl>
          <div>
            <dt>{t("Act", "अधिनियम")}</dt>
            <dd>
              {t("A law passed by a legislature.", "विधिमंडळाने संमत केलेला कायदा.")}
            </dd>
          </div>
          <div>
            <dt>{t("Amendment", "दुरुस्ती")}</dt>
            <dd>
              {t("A change to an existing text.", "विद्यमान मजकुरातील बदल.")}
            </dd>
          </div>
        </dl>
        <h2>{t("Frequently asked questions", "वारंवार विचारले जाणारे प्रश्न")}</h2>
        <details>
          <summary>
            {t(
              "Where can I look up a central Act?",
              "केंद्रीय अधिनियम कुठे शोधावा?",
            )}
          </summary>
          <p>
            {t(
              "Search India Code by title or Act number.",
              "इंडिया कोडवर नाव किंवा अधिनियम क्रमांक शोधा.",
            )}
          </p>
        </details>
        <details>
          <summary>
            {t("Can I send documents here?", "मी येथे कागदपत्रे पाठवू शकतो का?")}
          </summary>
          <p>{s.legal.confidentiality[l]}</p>
        </details>
      </>
    );
  if (page === "practice-areas") {
    const areas = s.areas.filter((a) => a.published);
    const area = areas.find((x) => x.slug === slug);
    if (area)
      return (
        <article>
          <p>{area.body[l]}</p>
          <aside>{s.legal.disclaimer[l]}</aside>
        </article>
      );
    return areas.length ? (
      <div className="two">
        {areas.map((a) => {
          const Icon = icons[subjects.indexOf(a.subject)];
          return (
            <a key={a.slug} className="row" href={path(l, page, a.slug)}>
              <Icon />
              {a.title[l]}
            </a>
          );
        })}
      </div>
    ) : (
      <p>
        {t(
          "No practice areas are currently listed.",
          "सध्या कोणतीही कार्यक्षेत्रे सूचीबद्ध नाहीत.",
        )}
      </p>
    );
  }
  if (page === "insights") {
    const articles = s.articles
      .filter((a) => a.published)
      .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
    const article = articles.find((x) => x.slug === slug);
    const meta = (a: (typeof articles)[number]) => (
      <small>
        {a.category[l]} · {a.publishedOn} ·{" "}
        {Math.ceil(a.body[l].split(/\s+/).length / 200)}{" "}
        {t("min read", "मिनिटे")}
      </small>
    );
    const card = (a: (typeof articles)[number]) => (
      <a key={a.slug} className="row" href={path(l, page, a.slug)}>
        {meta(a)}
        <h2>{a.title[l]}</h2>
        <p>{a.summary[l]}</p>
        {a.author[l]} ↗
      </a>
    );
    if (article) {
      const a = article,
        related = articles
          .filter((x) => x !== a)
          .sort(
            (x, y) =>
              Number(y.category[l] === a.category[l]) -
              Number(x.category[l] === a.category[l]),
          )
          .slice(0, 2);
      return (
        <>
          <article>
            {meta(a)}
            <p>
              {a.author[l]} · {t("Updated", "सुधारित")} {a.updatedOn}
            </p>
            <nav className="toc" aria-label={t("Contents", "अनुक्रमणिका")}>
              <strong>{t("Contents", "अनुक्रमणिका")}</strong>
              {a.sections[l].map((x, i) => (
                <a key={i} href={"#part-" + (i + 1)}>
                  {x.heading}
                </a>
              ))}
            </nav>
            {a.sections[l].map((x, i) => (
              <section key={i}>
                <h2 id={"part-" + (i + 1)}>{x.heading}</h2>
                <p>{x.body}</p>
              </section>
            ))}
            <h2>{t("References", "संदर्भ")}</h2>
            {links(a.sources)}
            <aside>{s.legal.disclaimer[l]}</aside>
            <Print mr={mr} article />
          </article>
          {!!related.length && (
            <>
              <h2>{t("Related articles", "संबंधित लेख")}</h2>
              <div className="two">{related.map(card)}</div>
            </>
          )}
        </>
      );
    }
    return (
      <Search
        mr={mr}
        items={articles.map((a) => ({
          category: a.category[l],
          text: [a.title, a.summary, a.author, a.body]
            .map((x) => x[l])
            .join(" "),
        }))}
      >
        {articles.map(card)}
      </Search>
    );
  }
  if (page === "terms" || page === "privacy" || page === "disclaimer")
    return (
      <article>
        <p>{s.legal[page][l]}</p>
        {page === "disclaimer" && <aside>{s.legal.confidentiality[l]}</aside>}
      </article>
    );
}
