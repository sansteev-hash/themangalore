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

const nextConfig: NextConfig = {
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
  // The whole site is the static page public/index.html.
  async rewrites() {
    return [{ source: "/", destination: "/index.html" }];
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
