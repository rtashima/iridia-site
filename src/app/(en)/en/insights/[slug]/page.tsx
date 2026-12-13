import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightArticlePage } from "@/components/pages/InsightArticlePage";
import { getInsight, getInsights, insightExists } from "@/lib/insights";
import { insightPath } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getInsights("en").map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight("en", slug);
  if (!insight) return {};
  return buildMetadata({
    locale: "en",
    title: insight.title,
    description: insight.description,
    path: insightPath(slug, "en"),
    languages: {
      pt: insightExists("pt", slug) ? insightPath(slug, "pt") : undefined,
      en: insightExists("en", slug) ? insightPath(slug, "en") : undefined,
    },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = getInsight("en", slug);
  if (!insight) notFound();
  return <InsightArticlePage locale="en" insight={insight} />;
}
