import { pair } from "./shared";
import { identity } from "./profile";
// Optional verified HTTPS origin. Vercel supplies the production hostname automatically.
const domain: string = "";
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const origin = new URL(
  domain || (host ? "https://" + host : "http://localhost:3000"),
).origin;
export const indexable =
  origin.startsWith("https://") &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
export const verification = { google: "", bing: "" };
export const social: { label: string; url: string }[] = [];
export const settings = { credit: pair(), acknowledgement: false };
export const name = pair(
  "Advocate " + identity.name.en,
  "अधिवक्ता " + identity.name.mr,
);
export const seo = {
  title: pair(
    name.en + " | Official Professional Profile",
    name.mr + " | अधिकृत व्यावसायिक माहिती",
  ),
  description: pair(
    "Official professional profile of " +
      name.en +
      ", featuring professional information, legal insights, and educational legal resources.",
    name.mr + " यांची अधिकृत व्यावसायिक माहिती, कायदेविषयक लेख आणि शैक्षणिक साधने.",
  ),
  image: "/images/social.jpg",
};

export const descriptions = {
  about: pair(
    "An introduction to " + name.en + " and his professional profile.",
    "अधिवक्ता " + identity.name.mr + " यांचा परिचय आणि व्यावसायिक माहिती.",
  ),
  profile: pair(
    "Read the professional profile of " +
      name.en +
      " and access the downloadable profile in English or Marathi.",
    name.mr + " यांची माहिती वाचा आणि इंग्रजी किंवा मराठीतील प्रत डाउनलोड करा.",
  ),
  education: pair(
    "Educational qualifications published by " + name.en + ".",
    name.mr + " यांनी प्रकाशित केलेली शैक्षणिक माहिती.",
  ),
  experience: pair(
    "Professional experience and career milestones for " + name.en + ".",
    name.mr + " यांचा व्यावसायिक अनुभव आणि कारकिर्दीतील टप्पे.",
  ),
  gallery: pair(
    "Professional photographs approved for publication by " + name.en + ".",
    name.mr + " यांनी प्रकाशनासाठी मंजूर केलेली व्यावसायिक छायाचित्रे.",
  ),
  "practice-areas": pair(
    "Practice areas listed on the official profile of " + name.en + ".",
    name.mr + " यांच्या अधिकृत परिचयातील कार्यक्षेत्रे.",
  ),
  insights: pair(
    "Browse English and Marathi guides to public legal resources, constitutional texts and legal research.",
    "संविधान, कायदेविषयक संशोधन आणि सार्वजनिक साधनांवरील इंग्रजी व मराठी लेख वाचा.",
  ),
  resources: pair(
    "Official Indian court, legislation and legal services links with a glossary and answers to common questions.",
    "न्यायालये, कायदे व विधी सेवांचे अधिकृत दुवे, शब्दार्थ आणि सामान्य प्रश्नांची उत्तरे.",
  ),
  contact: pair(
    "Office and correspondence information for " +
      name.en +
      " and guidance on confidentiality.",
    name.mr + " यांच्या कार्यालयाची माहिती, पत्रव्यवहार व गोपनीयतेबाबत सूचना.",
  ),
  privacy: pair(
    "How this profile handles visitor information, external links and hosting records.",
    "भेट देणाऱ्यांची माहिती, बाह्य दुवे आणि होस्टिंग नोंदींबाबत गोपनीयता धोरण.",
  ),
  terms: pair(
    "Terms for using the professional information and educational material on this website.",
    "येथील व्यावसायिक माहिती आणि शैक्षणिक साहित्य वापरण्याच्या अटी.",
  ),
  disclaimer: pair(
    "The informational purpose of this website, limits of legal information and confidentiality notice.",
    "या संकेतस्थळाचा उद्देश, कायदेविषयक माहितीच्या मर्यादा आणि गोपनीयतेबाबत सूचना.",
  ),
};
