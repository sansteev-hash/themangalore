import { Fragment } from "react";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Renders text where `[label](/url)` becomes a link. Everything else stays plain text. */
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match;
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    const external = /^https?:\/\//.test(href);
    parts.push(
      <a
        key={start}
        href={href}
        {...(external ? { target: "_blank", rel: "noopener" } : {})}
      >
        {label}
      </a>,
    );
    last = start + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <Fragment>{parts}</Fragment>;
}

/** The link targets in a text, for tests. */
export const linksIn = (text: string) =>
  [...text.matchAll(LINK)].map((m) => m[2]);
