import type { MetadataRoute } from "next";
import { posts } from "@/content/blog/posts";
import { siteConfig } from "@/content/site-config";

/** The English page, its five European language versions, the blog and its articles. */
const languages = ["de", "fr", "it", "es", "nl"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = {
    languages: {
      en: `${siteConfig.url}/`,
      ...Object.fromEntries(
        languages.map((code) => [code, `${siteConfig.url}/${code}`]),
      ),
      "x-default": `${siteConfig.url}/`,
    },
  };

  return [
    {
      url: `${siteConfig.url}/`,
      changeFrequency: "monthly",
      priority: 1,
      alternates,
    },
    ...languages.map((code) => ({
      url: `${siteConfig.url}/${code}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates,
    })),
    {
      url: `${siteConfig.url}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts.map((p) => ({
      url: `${siteConfig.url}/blog/${p.slug}`,
      lastModified: p.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
