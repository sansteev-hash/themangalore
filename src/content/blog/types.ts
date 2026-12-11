/**
 * Blog content model. Each article is plain data, rendered by
 * src/app/blog/[slug]/page.tsx. In text, `[label](/url)` becomes a link.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "note"; text: string };

export type Source = { title: string; url: string };

export type Post = {
  slug: string;
  title: string;
  /** Meta description: what Google shows under the title. Keep under 160 characters. */
  description: string;
  /** The searches this article is written for. Shown nowhere; used to plan content. */
  keywords: string[];
  category: "Treatment costs" | "Destination" | "Travel" | "Wellness";
  /** ISO dates, YYYY-MM-DD. */
  published: string;
  updated: string;
  readingMinutes: number;
  summary: string;
  body: Block[];
  faq?: { q: string; a: string }[];
  sources: Source[];
};
