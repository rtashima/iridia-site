import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/pages/ServiceDetailPage";
import { allServiceParams, serviceIdFromSlug, servicePath } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { getService } from "@/lib/services-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return allServiceParams("en");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const id = serviceIdFromSlug(slug, "en");
  if (!id) return {};
  const service = getService(id);
  return buildMetadata({
    locale: "en",
    title: service.title.en,
    description: service.summary.en,
    path: servicePath(id, "en"),
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const id = serviceIdFromSlug(slug, "en");
  if (!id) notFound();
  return <ServiceDetailPage locale="en" service={getService(id)} />;
}
