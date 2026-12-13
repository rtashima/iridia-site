import type { MetadataRoute } from "next";
import { getInsights } from "@/lib/insights";
import { paths, servicePath, insightPath, type ServiceId } from "@/lib/routes";
import { services } from "@/lib/services-content";
import { site, type Locale } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticKeys = Object.keys(paths) as (keyof typeof paths)[];
  const entries: MetadataRoute.Sitemap = [];

  for (const key of staticKeys) {
    for (const locale of ["pt", "en"] as Locale[]) {
      const path = paths[key][locale];
      entries.push({
        url: path === "/" ? `${site.url}/` : `${site.url}${path}`,
        alternates: {
          languages: {
            "pt-BR": paths[key].pt === "/" ? `${site.url}/` : `${site.url}${paths[key].pt}`,
            en: `${site.url}${paths[key].en}`,
          },
        },
      });
    }
  }

  for (const service of services) {
    for (const locale of ["pt", "en"] as Locale[]) {
      const id = service.id as ServiceId;
      entries.push({
        url: `${site.url}${servicePath(id, locale)}`,
        alternates: {
          languages: {
            "pt-BR": `${site.url}${servicePath(id, "pt")}`,
            en: `${site.url}${servicePath(id, "en")}`,
          },
        },
      });
    }
  }

  const slugs = new Set([...getInsights("pt"), ...getInsights("en")].map((item) => item.slug));
  for (const slug of slugs) {
    for (const locale of ["pt", "en"] as Locale[]) {
      if (!getInsights(locale).some((item) => item.slug === slug)) continue;
      const insight = getInsights(locale).find((item) => item.slug === slug);
      entries.push({
        url: `${site.url}${insightPath(slug, locale)}`,
        lastModified: insight ? new Date(`${insight.date}T00:00:00Z`) : undefined,
        alternates: {
          languages: {
            "pt-BR": `${site.url}${insightPath(slug, "pt")}`,
            en: `${site.url}${insightPath(slug, "en")}`,
          },
        },
      });
    }
  }

  return entries;
}
