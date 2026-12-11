import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostBody } from "@/components/blog/post-body";
import { getPost, posts } from "@/content/blog/posts";
import { siteConfig } from "@/content/site-config";
import { formatDate } from "@/lib/blog-format";

/** Every article is built as a static page. */
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: `${post.title} | Tideveda`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      siteName: "Tideveda",
      publishedTime: post.published,
      modifiedTime: post.updated,
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${siteConfig.url}/blog/${post.slug}`;
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: url,
        datePublished: post.published,
        dateModified: post.updated,
        image: `${siteConfig.url}/og.png`,
        author: {
          "@type": "Organization",
          name: "Tideveda",
          url: siteConfig.url,
        },
        publisher: { "@id": `${siteConfig.url}/#org` },
        keywords: post.keywords.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteConfig.url}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${siteConfig.url}/blog`,
          },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
      ...(post.faq
        ? [
            {
              "@type": "FAQPage",
              mainEntity: post.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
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
        <div className="tv-narrow">
          <nav className="tv-crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a> › <Link href="/blog">Blog</Link> ›{" "}
            {post.category}
          </nav>
          <h1>{post.title}</h1>
          <div className="tv-meta">
            <span className="tv-cat">{post.category}</span>
            <span>
              Published{" "}
              <time dateTime={post.published}>
                {formatDate(post.published)}
              </time>
            </span>
            {post.updated !== post.published && (
              <span>
                Updated{" "}
                <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </span>
            )}
            <span>{post.readingMinutes} min read</span>
            <span>By the Tideveda team</span>
          </div>
        </div>
      </section>

      <article className="tv-narrow tv-article">
        <p className="tv-summary">{post.summary}</p>
        <PostBody blocks={post.body} />

        {post.faq && (
          <section className="tv-faq">
            <h2>Common questions</h2>
            {post.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>
        )}

        <aside className="tv-cta">
          <h2>Get a free, written quote</h2>
          <p>
            Send us your reports and we&apos;ll reply within 48 hours with
            options from accredited hospitals and an all-in price.
          </p>
          <a className="tv-btn" href="/#contact">
            Get a free quote
          </a>
        </aside>

        <section className="tv-sources">
          <h2>Sources</h2>
          <ul>
            {post.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>More guides</h2>
          <ul>
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
