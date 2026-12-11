import { SiteFooter, SiteHeader } from "@/components/blog/site-chrome";
import "./blog.css";

/** Shared frame for the blog index and articles. */
export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <div className="tv">
      {/* The blog shares the home page's Google Fonts; this layout is the only place they load. */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font -- App Router layout, not pages/_document */}
      <link
        rel="stylesheet"
        precedence="default"
        href="https://fonts.googleapis.com/css2?family=Crimson+Text:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap"
      />
      <a className="tv-skip" href="#content">
        Skip to main content
      </a>
      <SiteHeader current="/blog" />
      <main id="content">{children}</main>
      <SiteFooter />
    </div>
  );
}
