import type { Metadata } from "next";
import { site, type Locale } from "@/lib/site";
import { translatePath } from "@/lib/routes";

function absolute(path: string) {
  if (path === "/") return `${site.url}/`;
  return `${site.url}${path}`;
}

export function buildMetadata({
  locale,
  title,
  description,
  path,
  absoluteTitle = false,
  languages,
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  languages?: { pt?: string; en?: string };
}): Metadata {
  const other = translatePath(path);
  const canonical = absolute(path);
  const hrefLang: Record<string, string> = {};
  if (languages) {
    if (languages.pt) hrefLang["pt-BR"] = absolute(languages.pt);
    if (languages.en) hrefLang.en = absolute(languages.en);
    hrefLang["x-default"] = absolute(languages.pt || path);
  } else {
    const ptPath = locale === "pt" ? path : other;
    const enPath = locale === "en" ? path : other;
    hrefLang["pt-BR"] = absolute(ptPath);
    hrefLang.en = absolute(enPath);
    hrefLang["x-default"] = absolute(ptPath);
  }

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      languages: hrefLang,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: site.name,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? ["en_US"] : ["pt_BR"],
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "IRIDIA Consulting" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}

export const layoutMetadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false },
} satisfies Metadata;
