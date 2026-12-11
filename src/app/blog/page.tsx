import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/content/blog/posts";
import { siteConfig } from "@/content/site-config";
import { formatDate } from "@/lib/blog-format";

const title = "Medical travel blog: costs, visas and recovery in India";
const description =
  "Guides from Tideveda on treatment costs in India, the e-Medical visa, recovering in Mangaluru, and Ayurveda and nature cure.";

export const metadata: Metadata = {
  title: `${title} | Tideveda`,
  description,
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": "/blog/rss.xml" },
  },
  openGraph: {
    type: "website",
    title,
    description,
    url: "/blog",
    siteName: "Tideveda",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function BlogIndex() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Tideveda blog",
    url: `${siteConfig.url}/blog`,
    publisher: { "@id": `${siteConfig.url}/#org` },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${siteConfig.url}/blog/${p.slug}`,
      datePublished: p.published,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="tv-hero">
        <div className="tv-wrap">
          <h1>Medical travel blog</h1>
          <p className="tv-lead">
            Plain-English guides to treatment costs in India, visas and travel,
            and recovering on the Mangaluru coast.
          </p>
        </div>
      </section>
      <div className="tv-wrap tv-grid">
        {posts.map((p) => (
          <Link className="tv-card" href={`/blog/${p.slug}`} key={p.slug}>
            <span className="tv-cat">{p.category}</span>
            <h2>{p.title}</h2>
            <p>{p.summary}</p>
            <span style={{ fontSize: 14, color: "var(--mute)" }}>
              {formatDate(p.published)} · {p.readingMinutes} min read
            </span>
            <span className="more">Read the guide</span>
          </Link>
        ))}
      </div>
    </>
  );
}
