import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const base = "http://localhost:3000";
const sitemap = readFileSync("out/sitemap.xml", "utf8");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]),
);
const paths = urls.map((x) => x.pathname);
assert(paths.length >= 26 && new Set(paths).size === paths.length);
const browser = await chromium.launch({ channel: "chrome", headless: true });
const issues = [],
  titles = new Set(),
  descriptions = new Set();
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(6000);
  p.on("pageerror", (e) => issues.push(e.message));
  p.on("console", (msg) => {
    if (msg.type() === "error") issues.push(msg.text());
  });
  p.on("response", (r) => {
    if (r.status() >= 400) issues.push(r.url());
  });
  const assets = new Set([
    "/icon.svg",
    "/manifest.webmanifest",
    "/images/mg-180.png",
    "/images/mg-192.png",
    "/images/mg-512.png",
    "/images/social.jpg",
    "/robots.txt",
    "/sitemap.xml",
  ]);
  for (const url of urls) {
    const path = url.pathname;
    await p.setViewportSize({ width: 1440, height: 960 });
    assert.equal((await p.goto(base + path)).status(), 200, path);
    const data = await p.evaluate(() => ({
      lang: document.documentElement.lang,
      title: document.title,
      description: document.querySelector("meta[name=description]").content,
      canonical: document.querySelector("link[rel=canonical]").href,
      alternate: document.querySelectorAll("link[hreflang]").length,
      graph: JSON.parse(
        document.querySelector('script[type="application/ld+json"]')
          .textContent,
      )["@graph"],
      links: [...document.links].map((a) => a.getAttribute("href")),
      h1: document.querySelectorAll("h1").length,
      images: [...document.images].every((i) => i.hasAttribute("alt")),
    }));
    assert.equal(data.lang, path.startsWith("/mr/") ? "mr" : "en");
    assert.equal(data.canonical, url.href);
    assert.equal(data.alternate, 3);
    assert.equal(data.h1, 1);
    assert(data.images);
    titles.add(data.title);
    descriptions.add(data.description);
    for (const type of [
      "Person",
      "WebSite",
      "BreadcrumbList",
      ...(/\/insights\/.+/.test(path) ? ["Article"] : []),
      ...(/\/(profile|about)\/$/.test(path) ? ["ProfilePage"] : []),
    ])
      assert(
        data.graph.some((x) => x["@type"] === type),
        path + type,
      );
    for (const href of data.links) {
      if (href.startsWith("#"))
        assert.equal(await p.locator(href).count(), 1, href);
      else if (href.startsWith("/") && href.includes(".")) assets.add(href);
      else if (href.startsWith("/"))
        assert(paths.includes(href), path + " links to " + href);
      else assert(/^(https:|mailto:|tel:)/.test(href), href);
    }
    for (const width of [1440, 1160, 768, 390, 320]) {
      await p.setViewportSize({ width, height: 900 });
      await p.evaluate(() => document.fonts.ready);
      if (
        await p.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        issues.push(path + " overflow " + width);
      if (path === "/" && [1440, 390].includes(width)) {
        await p.waitForTimeout(1100);
        await p.screenshot({ path: ".test" + width + ".png" });
      }
    }
    if (
      [
        "/",
        "/mr/",
        "/profile/",
        "/insights/",
        "/resources/",
        "/insights/finding-an-act/",
      ].includes(path)
    ) {
      await p.waitForTimeout(1100);
      await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
      const violations = await p.evaluate(async () =>
        (
          await axe.run({
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
            },
          })
        ).violations.map((v) => [
          v.id,
          v.nodes.slice(0, 2).map((n) => n.target),
        ]),
      );
      if (violations.length) issues.push([path, violations]);
    }
  }
  console.log(
    paths.length,
    "pages;",
    titles.size,
    "unique titles;",
    descriptions.size,
    "unique descriptions",
  );
  assert.equal(titles.size, urls.length);
  assert.equal(descriptions.size, urls.length);
  for (const path of assets)
    assert.equal((await fetch(base + path)).status, 200, path);
  assert(
    (await (await fetch(base + "/robots.txt")).text()).includes(
      "Sitemap: " + urls[0].origin + "/sitemap.xml",
    ),
  );
  for (const path of ["/missing-page/", "/admin/", "/api/profile/"]) {
    const res = await fetch(base + path);
    assert.equal(res.status, 404);
    assert((await res.text()).includes("Page not found"));
  }
  await p.goto(base);
  await p.locator(".lang").click();
  await p.waitForURL(base + "/mr/");
  await p.locator(".lang").click();
  await p.waitForURL(base + "/");
  await p.getByRole("button", { name: "Menu" }).click();
  await p.locator("header nav:visible").getByText("Legal Insights").click();
  await p.waitForURL(base + "/insights/");
  await p.locator("input[type=search]").fill("India Code");
  await p.waitForFunction(() => document.querySelectorAll(".row").length === 1);
  await p.locator("select").selectOption("Constitutional awareness");
  await p.getByText("No articles found.").waitFor();
  await p.getByText("Reset").click();
  await p.locator(".row").first().click();
  await p.locator(".toc a").first().click();
  await p.waitForURL(/#part-1/);
  await p.goto(base);
  for (const selector of [".intro", ".beam", ".draw path"])
    assert.notEqual(
      await p
        .locator(selector)
        .first()
        .evaluate((el) => getComputedStyle(el).animationName),
      "none",
    );
  await p.emulateMedia({ reducedMotion: "reduce" });
  for (const selector of [".intro", ".beam", ".draw path"])
    assert.equal(
      await p
        .locator(selector)
        .first()
        .evaluate((el) => getComputedStyle(el).animationName),
      "none",
    );
  console.log(JSON.stringify([...new Set(issues)].slice(0, 5)));
  assert.deepEqual(issues, []);
  console.log("Static checks passed");
} finally {
  await browser.close();
}
