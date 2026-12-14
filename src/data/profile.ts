import { pair } from "./shared";
// Set portrait to an approved public image path.
export const identity = {
  name: {
    en: "Mahesh Gundewad",
    mr: "महेश गुंडेवाड",
  },
  designation: {
    en: "Advocate & Legal Professional",
    mr: "अधिवक्ता आणि विधी व्यावसायिक",
  },
  portrait: "",
  biography: {
    en: "Mahesh Gundewad is an advocate and legal professional. This profile brings together his professional information and a selection of public legal resources for readers in English and Marathi.",
    mr: "महेश गुंडेवाड हे अधिवक्ता आणि विधी व्यावसायिक आहेत. येथे त्यांची व्यावसायिक माहिती आणि सार्वजनिक कायदेविषयक साधने इंग्रजी व मराठीत उपलब्ध आहेत.",
  },
};
export const profile: Record<string, ReturnType<typeof pair>> = {
  enrollment: pair(),
  year: pair(),
  courts: pair(),
  memberships: pair(),
  languages: pair(),
  philosophy: pair(),
};
export const downloads = pair(
  "/documents/profile-en.pdf",
  "/documents/profile-mr.pdf",
);
