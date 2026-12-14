export const pair = (en = "", mr = "") => ({ en, mr });
export type Lang = "en" | "mr";
export const routes = {
  home: pair("Home", "मुख्यपृष्ठ"),
  about: pair("About", "परिचय"),
  "practice-areas": pair("Practice Areas", "कार्य‌क्षेत्रे"),
  profile: pair("Professional Profile", "व्यावसायिक माहिती"),
  insights: pair("Legal Insights", "कायदेविषयक लेख"),
  resources: pair("Legal Resources", "कायदेविषयक साधने"),
  contact: pair("Contact", "संपर्क"),
  gallery: pair("Gallery", "छायाचित्रे"),
  education: pair("Educational Qualifications", "शैक्षणिक पात्रता"),
  experience: pair("Professional Experience", "व्यावसायिक अनुभव"),
  privacy: pair("Privacy Policy", "गोपनीयता धोरण"),
  terms: pair("Terms of Use", "वापराच्या अटी"),
  disclaimer: pair("Legal Disclaimer", "कायदेशीर सूचना"),
};
export type Page = keyof typeof routes;
export const pages = Object.keys(routes) as Page[];
export const path = (lang: Lang, page: Page = "home", slug = "") =>
  (lang === "mr" ? "/mr" : "") +
  (page === "home" ? "" : "/" + page) +
  (slug ? "/" + slug : "") +
  "/";
export const fields = {
  education: pair("Education", "शिक्षण"),
  enrollment: pair("Bar Council enrollment number", "बार कौन्सिल नोंदणी क्रमांक"),
  year: pair("Year of enrollment", "नोंदणी वर्ष"),
  experience: pair("Professional experience", "व्यावसायिक अनुभव"),
  courts: pair("Courts of practice", "न्यायालये"),
  memberships: pair("Memberships", "सदस्यत्व"),
  languages: pair("Languages", "भाषा"),
  philosophy: pair("Professional philosophy", "व्यावसायिक तत्त्वे"),
};
export const contacts = {
  address: pair("Office address", "कार्यालयाचा पत्ता"),
  email: pair("Email", "ईमेल"),
  phone: pair("Telephone", "दूरध्वनी"),
  hours: pair("Office hours", "कार्यालयीन वेळ"),
  correspondence: pair("Correspondence", "पत्रव्यवहार"),
};
export const subjects = [
  "Civil Law",
  "Criminal Law",
  "Constitutional Law",
  "Family and Matrimonial Law",
  "Property and Real Estate Law",
  "Consumer Protection Law",
  "Corporate and Commercial Law",
  "Labour and Employment Law",
  "Cyber Law",
  "Banking and Financial Law",
  "Legal Documentation",
  "Arbitration and Dispute Resolution",
];

export type Bilingual = ReturnType<typeof pair>;
export type Milestone = {
  year: string;
  title: Bilingual;
  description: Bilingual;
};
