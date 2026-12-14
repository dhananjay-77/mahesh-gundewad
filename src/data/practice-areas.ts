import type { Bilingual } from "./shared";
// Use a subject from shared.ts. Only published entries produce routes.
export const areas: {
  subject: string;
  slug: string;
  title: Bilingual;
  body: Bilingual;
  published: boolean;
}[] = [];
