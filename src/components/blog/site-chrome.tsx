import Link from "next/link";

/** Header and footer for Next.js-rendered pages, matching public/index.html. */
const nav = [
  ["/#services", "Services"],
  ["/#packages", "Packages"],
  ["/#mangaluru", "Why Mangaluru"],
  ["/#wellness", "Wellness"],
  ["/#quality", "Quality"],
  ["/blog", "Blog"],
] as const;

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="tv-head">
      <div className="tv-wrap tv-bar">
        <a className="tv-brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG logo */}
          <img src="/icon.svg" alt="" width={44} height={44} />
          Tideveda
        </a>
        <nav className="tv-nav" aria-label="Main">
          {nav.map(([href, label]) => {
            const Tag = href === "/blog" ? Link : "a";
            return (
              <Tag
                key={href}
                href={href}
                aria-current={current === href ? "page" : undefined}
              >
                {label}
              </Tag>
            );
          })}
        </nav>
        <a className="tv-btn" href="/#contact">
          Free quote
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="tv-foot">
      <div className="tv-wrap">
        <div className="cols">
          <a href="/" style={{ font: "700 24px 'Crimson Text', serif" }}>
            Tideveda
          </a>
          <a href="/#services">Services</a>
          <a href="/#packages">Packages</a>
          <Link href="/blog">Blog</Link>
          <a href="/#contact">Contact</a>
          <a href="/#privacy">Privacy &amp; terms</a>
        </div>
        <p>
          © 2026 Tideveda. Tideveda is a medical travel facilitator, not a
          hospital. Articles are general information, not medical advice.
        </p>
      </div>
    </footer>
  );
}
