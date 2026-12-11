// Builds one page per European language (public/de/index.html, …) from the
// English page public/index.html, so each language has its own address,
// title and description for search engines. Runs before `next dev` and
// `next build`; the generated files are git-ignored. Edit public/index.html.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const site = "https://www.themangalore.in";
const languages = [
  { code: "de", page: "deutsch", locale: "de_DE" },
  { code: "fr", page: "francais", locale: "fr_FR" },
  { code: "it", page: "italiano", locale: "it_IT" },
  { code: "es", page: "espanol", locale: "es_ES" },
  { code: "nl", page: "nederlands", locale: "nl_NL" },
];

const source = readFileSync("public/index.html", "utf8");
const attr = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Replaces exactly one match, so a changed source page fails loudly. */
function swap(html, pattern, replacement) {
  const matches = html.match(new RegExp(pattern, "g"));
  if (!matches || matches.length !== 1)
    throw new Error(`Expected one match for ${pattern} in public/index.html`);
  return html.replace(pattern, replacement);
}

for (const { code, page, locale } of languages) {
  const section = source.match(
    new RegExp(`<section class="page" id="p-${page}"[\\s\\S]*?</section>`),
  );
  if (!section) throw new Error(`No section p-${page} in public/index.html`);
  const title = section[0].match(/<h1>(.*?)<\/h1>/)[1];
  const lead = section[0].match(/<p class="lead">(.*?)<\/p>/)[1];
  const url = `${site}/${code}`;

  let html = source;
  html = swap(
    html,
    /<html lang="en" data-start="home">/,
    `<html lang="${code}" data-start="${page}">`,
  );
  html = swap(
    html,
    /<title>.*?<\/title>/,
    `<title>${title} | Tideveda</title>`,
  );
  html = swap(
    html,
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${attr(lead)}">`,
  );
  html = swap(
    html,
    /<link rel="canonical" href="[^"]*">/,
    `<link rel="canonical" href="${url}">`,
  );
  html = swap(
    html,
    /<meta property="og:url" content="[^"]*">/,
    `<meta property="og:url" content="${url}">`,
  );
  html = swap(
    html,
    /<meta property="og:locale" content="[^"]*">/,
    `<meta property="og:locale" content="${locale}">`,
  );
  html = swap(
    html,
    /<meta property="og:title" content="[^"]*">/,
    `<meta property="og:title" content="${attr(title)} | Tideveda">`,
  );
  html = swap(
    html,
    /<meta property="og:description" content="[^"]*">/,
    `<meta property="og:description" content="${attr(lead)}">`,
  );
  html = swap(
    html,
    /<section class="page on" id="p-home"/,
    '<section class="page" id="p-home"',
  );
  html = swap(
    html,
    new RegExp(`<section class="page" id="p-${page}"`),
    `<section class="page on" id="p-${page}"`,
  );

  mkdirSync(`public/${code}`, { recursive: true });
  writeFileSync(`public/${code}/index.html`, html);
}
console.log(`Built ${languages.length} language pages.`);
