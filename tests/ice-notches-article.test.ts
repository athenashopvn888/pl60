import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { ICE_NOTCHES_ARTICLE, ICE_NOTCHES_MARKDOWN } from "../app/resources/iceNotchesArticle.ts";

const TITLE = "What Are Ice Notches in a Bong? Decoding Those Little Dents in the Neck";
const CANONICAL_PATH = "/resources/what-are-ice-notches-in-a-bong";

function plain(value: string, stripOrderedMarkers: boolean): string {
  const lines = stripOrderedMarkers
    ? value.split("\n").map((line) => (/^\d+\.\s+/.test(line) ? line.replace(/^\d+\.\s+/, "") : line))
    : value.split("\n");
  return lines
    .join("\n")
    .replace(/^#{1,4}\s+/gm, "")
    .replace(/^\|(?:\s*:?-+:?\s*\|)+\s*$/gm, "")
    .replace(/^\||\|$/gm, "")
    .replace(/\|/g, " ")
    .replace(/^-\s+/gm, "")
    .replace(/\*\*/g, "")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

test("ice notches article keeps the supplied body, title, and dates", () => {
  const blocks = ICE_NOTCHES_ARTICLE.blocks ?? [];
  const visible = [
    ICE_NOTCHES_ARTICLE.title,
    `Last checked: ${ICE_NOTCHES_ARTICLE.lastChecked}`,
    ...blocks.flatMap((block) => {
      if (block.type === "p" || block.type === "h2" || block.type === "h3") return [block.text];
      if (block.type === "list" || block.type === "ol") return block.items;
      return [...block.headers, ...block.rows.flat()];
    }),
  ].join("\n");

  assert.equal(ICE_NOTCHES_ARTICLE.title, TITLE);
  assert.equal(ICE_NOTCHES_ARTICLE.path, CANONICAL_PATH);
  assert.deepEqual(ICE_NOTCHES_ARTICLE.slug, ["what-are-ice-notches-in-a-bong"]);
  assert.equal(ICE_NOTCHES_ARTICLE.lastChecked, "2026-12-16");
  assert.equal(ICE_NOTCHES_ARTICLE.datePublished, "2026-12-22");
  assert.equal(ICE_NOTCHES_ARTICLE.dateModified, "2026-12-22");
  assert.ok(ICE_NOTCHES_ARTICLE.metaDescription.length <= 155);
  assert.equal(plain(visible, false), plain(ICE_NOTCHES_MARKDOWN, true));
  assert.equal(visible.includes("1. Through the water"), true);
  assert.equal(visible.includes("2. Past the ice"), true);
  assert.equal(ICE_NOTCHES_MARKDOWN.includes("3.5"), false);
  assert.deepEqual(
    [...ICE_NOTCHES_MARKDOWN.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((match) => match[1]),
    ["/resources/live-resin-vs-live-rosin"],
  );
  assert.equal(blocks.some((block) => block.type === "table"), true);
  assert.equal(blocks.some((block) => block.type === "ol"), true);
  assert.equal(blocks.some((block) => block.type === "list"), true);
});

test("ice notches page metadata stays on this article", async () => {
  const route = await readFile(new URL("../app/resources/[...slug]/page.tsx", import.meta.url), "utf8");
  const data = await readFile(new URL("../app/resources/resourceData.ts", import.meta.url), "utf8");
  const sitemap = await readFile(new URL("../app/sitemap.ts", import.meta.url), "utf8");
  const view = await readFile(new URL("../app/resources/ResourceView.tsx", import.meta.url), "utf8");
  assert.match(data, /ICE_NOTCHES_ARTICLE/);
  assert.match(sitemap, /RESOURCE_PATHS/);
  assert.match(route, /"@type": "Article"/);
  assert.match(route, /headline: page\.title/);
  assert.match(route, /datePublished: page\.datePublished/);
  assert.match(route, /name: "The Planet 60"/);
  assert.doesNotMatch(route, /BreadcrumbList|FAQPage|Review|AggregateRating|Product|Offer/);
  assert.match(route, /page\.seoTitle \?\? `\$\{page\.title\} \| The Planet 60`/);
  assert.match(route, /alternates: \{ canonical: `\$\{RESOURCE_SITE\}\$\{page\.path\}` \}/);
  assert.match(view, /\/resources\/live-resin-vs-live-rosin/);
});
