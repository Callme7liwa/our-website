import type { MetadataRoute } from "next";
import { getArticlesIndex, getProjects } from "@/lib/content/load";
import { locales } from "@/lib/i18n/config";
import { absoluteUrl } from "@/lib/seo";
import { MARKET_CITIES, MARKET_SERVICES } from "@/lib/seo-markets";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  for (const locale of locales) {
    entries.push(
      {
        url: absoluteUrl(`/${locale}`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.95,
      },
      {
        url: absoluteUrl(`/${locale}/work`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
      },
      {
        url: absoluteUrl(`/${locale}/journal`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: absoluteUrl(`/${locale}/markets`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.85,
      },
    );

    for (const project of getProjects(locale)) {
      entries.push({
        url: absoluteUrl(`/${locale}/work/${project.id}`),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }

    for (const article of getArticlesIndex(locale)) {
      entries.push({
        url: absoluteUrl(`/${locale}/journal/${article.slug}`),
        lastModified: article.date ? new Date(article.date) : now,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }

    for (const service of MARKET_SERVICES) {
      for (const city of MARKET_CITIES) {
        entries.push({
          url: absoluteUrl(`/${locale}/services/${service.key}/${city.slug}`),
          lastModified: now,
          changeFrequency: "weekly",
          priority: 0.75,
        });
      }
    }
  }

  return entries;
}
