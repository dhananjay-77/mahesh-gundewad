import { identity, profile, downloads } from "@/src/data/profile";
import { contact, map } from "@/src/data/contact";
import { areas } from "@/src/data/practice-areas";
import { education } from "@/src/data/education";
import { experience } from "@/src/data/experience";
import { gallery } from "@/src/data/gallery";
import { resources } from "@/src/data/legal-resources";
import { settings, seo, social } from "@/src/data/site-config";
import { legal } from "@/src/data/legal";
import { articles } from "./articles";
import { subjects } from "@/src/data/shared";
export * from "@/src/data/shared";
const published = areas.filter((a) => a.published);
if (
  new Set(published.map((a) => a.slug)).size !== published.length ||
  published.some(
    (a) =>
      !subjects.includes(a.subject) ||
      !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug) ||
      !a.title.en ||
      !a.title.mr ||
      !a.body.en ||
      !a.body.mr,
  )
)
  throw Error("Review practice subjects, translations and slugs");
export const site = {
  identity,
  profile,
  downloads,
  contact,
  areas: published,
  education,
  experience,
  timeline: [...education, ...experience].sort((a, b) =>
    b.year.localeCompare(a.year),
  ),
  gallery,
  resources,
  settings: { ...settings, map },
  legal,
  articles,
  seo,
  social,
};
export type Site = typeof site;
