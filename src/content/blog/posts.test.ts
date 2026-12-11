import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { linksIn } from "@/components/blog/rich-text";
import { posts } from "./posts";

const home = readFileSync("public/index.html", "utf8");
const homeIds = new Set(
  [...home.matchAll(/(?:id|data-page)="([^"]+)"/g)].map((m) => m[1]),
);
const slugs = new Set(posts.map((p) => p.slug));
const languagePages = new Set(["/de", "/fr", "/it", "/es", "/nl"]);

const allText = (p: (typeof posts)[number]) =>
  p.body.flatMap((b) =>
    "text" in b
      ? [b.text]
      : "items" in b
        ? b.items
        : "rows" in b
          ? b.rows.flat()
          : [],
  );

describe("blog posts", () => {
  it("have unique, URL-safe slugs", () => {
    expect(slugs.size).toBe(posts.length);
    for (const p of posts) expect(p.slug).toMatch(/^[a-z0-9-]+$/);
  });

  it("have search-friendly titles and descriptions", () => {
    for (const p of posts) {
      expect(p.title.length, p.slug).toBeLessThanOrEqual(90);
      expect(p.description.length, p.slug).toBeGreaterThan(70);
      expect(p.description.length, p.slug).toBeLessThanOrEqual(160);
      expect(p.updated >= p.published, p.slug).toBe(true);
      expect(p.sources.length, p.slug).toBeGreaterThan(0);
    }
  });

  it("only link to pages and sections that exist", () => {
    for (const p of posts) {
      for (const href of allText(p).flatMap(linksIn)) {
        if (href.startsWith("/blog/"))
          expect(slugs, href).toContain(href.slice(6));
        else if (href.startsWith("/#"))
          expect(homeIds, href).toContain(href.slice(2));
        else expect(languagePages, href).toContain(href);
      }
    }
  });

  it("are linked from the home page only by real slugs", () => {
    for (const [, slug] of home.matchAll(/href="\/blog\/([^"]+)"/g))
      expect(slugs).toContain(slug);
  });
});
