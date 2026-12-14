import { preload } from "react-dom";
import { name as fullName } from "@/src/data/site-config";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileText,
  LibraryBig,
  ChevronDown,
} from "lucide-react";
import { Lang, Page, Site, path, routes } from "@/lib/content";
import { Balance, Court } from "./brand";
import { Reveal, Photo } from "./actions";
export function Portrait({ s, l }: { s: Site; l: Lang }) {
  return (
    <div className="portrait">
      {s.identity.portrait ? (
        <Photo id={s.identity.portrait} alt={s.identity.name[l]} />
      ) : (
        <div aria-hidden="true">
          <Balance />
          <span>MG</span>
        </div>
      )}
    </div>
  );
}
export default function Home({ s, l }: { s: Site; l: Lang }) {
  const imageSrcSet =
    "/images/justice-600.avif 600w, /images/justice-1080.avif 1080w, /images/justice-1536.avif 1536w";
  const imageSizes = "(max-width:700px) 480px, 73vw";
  preload("/images/justice-1080.avif", {
    as: "image",
    type: "image/avif",
    imageSrcSet,
    imageSizes,
    fetchPriority: "high",
  });
  const mr = l === "mr",
    name = s.identity.name[l].split(" ");
  const tiles: [Page, React.ReactNode, string][] = [
    [
      "practice-areas",
      <Court key="court" />,
      mr ? "कायद्याची क्षेत्रे" : "Fields of law",
    ],
    [
      "profile",
      <FileText className="draw" key="doc" />,
      mr ? "शिक्षण आणि प्रवास" : "Background & timeline",
    ],
    [
      "insights",
      <BookOpen key="book" />,
      mr ? "लेख आणि मार्गदर्शन" : "Articles & perspectives",
    ],
    [
      "resources",
      <LibraryBig key="lib" />,
      mr ? "अधिकृत दुवे" : "Official links & guides",
    ],
  ];
  return (
    <>
      <section className="hero">
        <picture>
          <source type="image/avif" srcSet={imageSrcSet} sizes={imageSizes} />

          <img
            src="/images/justice.webp"
            width="1536"
            height="1024"
            fetchPriority="high"
            className="still"
            alt=""
          />
        </picture>
        <div className="wrap">
          <div className="intro">
            <h1>
              <span className="eyebrow">{mr ? "अधिवक्ता" : "Advocate"}</span>
              {name.shift()}
              <br />
              {name.join(" ")}
            </h1>
            <p className="role">{s.identity.designation[l]}</p>
            <div className="ornament">
              <i />
            </div>
            <p className="motto">
              {mr
                ? "सचोटी. न्याय. व्यावसायिक उत्कृष्टता."
                : "Integrity. Justice. Professional Excellence."}
            </p>

            <a className="btn" href={path(l, "profile")}>
              {mr ? "व्यावसायिक माहिती पहा" : "View Professional Profile"}{" "}
              <ArrowRight size={19} />
            </a>
          </div>
        </div>
        <a
          href="#explore"
          className="scroll"
          aria-label={mr ? "पुढे" : "Explore"}
        >
          <ChevronDown size={21} />
        </a>
      </section>
      <section id="explore">
        <div className="wrap tiles">
          {tiles.map(([p, icon, caption]) => (
            <a key={p} href={path(l, p)}>
              {icon}
              <div>
                <h2>{routes[p][l]}</h2>
                <span>{caption}</span>
              </div>
              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </section>
      <Reveal>
        <section className="wrap split about">
          <Portrait s={s} l={l} />
          <div>
            <span className="eyebrow">
              {mr ? "परिचय" : "About the advocate"}
            </span>
            <h2>{fullName[l]}</h2>
            <p>{s.identity.biography[l]}</p>
            <a className="more" href={path(l, "about")}>
              {mr ? "अधिक वाचा" : "Read biography"} <ArrowRight size={17} />
            </a>
          </div>
        </section>
      </Reveal>
    </>
  );
}
