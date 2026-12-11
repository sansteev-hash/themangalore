import { posts } from "@/content/blog/posts";
import { siteConfig } from "@/content/site-config";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** RSS feed of blog articles, so readers and aggregators can follow new posts. */
export function GET() {
  const items = posts
    .map((p) => {
      const url = `${siteConfig.url}/blog/${p.slug}`;
      const [y, m, d] = p.published.split("-").map(Number);
      return `<item><title>${esc(p.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(Date.UTC(y, m - 1, d)).toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Tideveda blog</title><link>${siteConfig.url}/blog</link><description>Guides to medical and wellness travel to Mangaluru, India.</description><language>en</language>${items}</channel></rss>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
