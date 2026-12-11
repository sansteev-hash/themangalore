import type { NextConfig } from "next";

// Old TheMangalore.in pages → the closest section of the new Tideveda page.
const oldPages: [string, string][] = [
  ["/services", "/#services"],
  ["/services/:slug", "/#services"],
  ["/training", "/"],
  ["/products", "/"],
  ["/about", "/#about"],
  ["/contact", "/#contact"],
  ["/privacy", "/#privacy"],
  ["/terms", "/#privacy"],
];

// Security headers for every response. The page uses inline styles and
// scripts, Google Fonts and one YouTube video, so those are the only outside
// sources allowed.
const isDev = process.env.NODE_ENV !== "production";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  // The ice-cream video loads from YouTube's privacy-enhanced domain on click.
  "frame-src https://www.youtube-nocookie.com",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // The whole site is the static page public/index.html, plus one copy per
  // European language built by scripts/build-language-pages.mjs.
  async rewrites() {
    return [
      { source: "/", destination: "/index.html" },
      { source: "/:lang(de|fr|it|es|nl)", destination: "/:lang/index.html" },
      // Ad landing page and its thank-you page (both noindex).
      { source: "/free-quote", destination: "/lp/index.html" },
      { source: "/thank-you", destination: "/lp/thank-you.html" },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return oldPages.map(([source, destination]) => ({
      source,
      destination,
      permanent: false,
    }));
  },
};

export default nextConfig;
