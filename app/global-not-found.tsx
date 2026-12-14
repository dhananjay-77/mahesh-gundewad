import "./styles.css";
import { Mark } from "@/components/brand";

import { name } from "@/src/data/site-config";
export const metadata = {
  title: "Page not found | " + name.en,
  robots: { index: false },
};
import { path } from "@/src/data/shared";
export default function Missing() {
  return (
    <html lang="en">
      <body>
        <main className="errorPage">
          <Mark />
          <h1>404 · Page not found</h1>
          <p lang="mr">हे पृष्ठ सापडले नाही.</p>
          <div>
            <a href={path("en")} className="btn">
              Home
            </a>{" "}
            <a href={path("mr")} lang="mr" className="btn">
              मुख्यपृष्ठ
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
