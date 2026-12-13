import type { Locale } from "@/lib/site";

export const paths = {
  home: { pt: "/", en: "/en" },
  services: { pt: "/servicos", en: "/en/services" },
  sectors: { pt: "/setores", en: "/en/sectors" },
  insights: { pt: "/insights", en: "/en/insights" },
  about: { pt: "/sobre", en: "/en/about" },
  contact: { pt: "/contato", en: "/en/contact" },
  privacy: { pt: "/privacidade", en: "/en/privacy" },
  terms: { pt: "/termos", en: "/en/terms" },
} as const;

export type RouteKey = keyof typeof paths;

const serviceSlugs = {
  avsec: { pt: "avsec-controle-qualidade", en: "avsec-quality-control" },
  infrastructure: {
    pt: "projetos-infraestrutura-aeroportuaria",
    en: "airport-projects-infrastructure",
  },
  customs: { pt: "alfandegamento-recintos-courier", en: "bonded-premises-courier" },
  institutional: {
    pt: "assuntos-regulatorios-aviacao-civil",
    en: "civil-aviation-regulatory-affairs",
  },
} as const;

export type ServiceId = keyof typeof serviceSlugs;

export function servicePath(id: ServiceId, locale: Locale) {
  const slug = serviceSlugs[id][locale];
  return locale === "pt" ? `/servicos/${slug}` : `/en/services/${slug}`;
}

export function serviceIdFromSlug(slug: string, locale: Locale): ServiceId | null {
  const entry = (Object.entries(serviceSlugs) as [ServiceId, (typeof serviceSlugs)[ServiceId]][]).find(
    ([, value]) => value[locale] === slug,
  );
  return entry ? entry[0] : null;
}

export function serviceSlug(id: ServiceId, locale: Locale) {
  return serviceSlugs[id][locale];
}

export function allServiceParams(locale: Locale) {
  return (Object.keys(serviceSlugs) as ServiceId[]).map((id) => ({
    slug: serviceSlugs[id][locale],
  }));
}

export function insightPath(slug: string, locale: Locale) {
  return locale === "pt" ? `/insights/${slug}` : `/en/insights/${slug}`;
}

/** Path of the same page in the other language. Insight articles share a slug. */
export function translatePath(pathname: string): string {
  const path = pathname.split("?")[0].replace(/\/$/, "") || "/";

  for (const pair of Object.values(paths)) {
    if (path === pair.pt) return pair.en;
    if (path === pair.en) return pair.pt;
  }

  for (const id of Object.keys(serviceSlugs) as ServiceId[]) {
    const pt = servicePath(id, "pt");
    const en = servicePath(id, "en");
    if (path === pt) return en;
    if (path === en) return pt;
  }

  const ptInsight = path.match(/^\/insights\/([^/]+)$/);
  if (ptInsight) return `/en/insights/${ptInsight[1]}`;
  const enInsight = path.match(/^\/en\/insights\/([^/]+)$/);
  if (enInsight) return `/insights/${enInsight[1]}`;

  return path.startsWith("/en") ? "/" : "/en";
}

export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "pt";
}
