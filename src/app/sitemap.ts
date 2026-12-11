import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site-config";

/** The English page and its five European language versions. */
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
  ];
}
