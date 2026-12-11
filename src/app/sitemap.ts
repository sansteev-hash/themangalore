import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site-config";

/** The site is one page; its sections are reached by #links. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteConfig.url, changeFrequency: "monthly", priority: 1 }];
}
