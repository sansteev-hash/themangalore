import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";
import "./globals.css";

// The home page is the static file public/index.html (see next.config.ts).
// This layout only wraps Next.js's own pages, such as the 404 page.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
