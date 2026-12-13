import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/pages/ServiceDetailPage";
import { allServiceParams, serviceIdFromSlug, servicePath } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { getService } from "@/lib/services-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return allServiceParams("pt");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const id = serviceIdFromSlug(slug, "pt");
  if (!id) return {};
  const service = getService(id);
  return buildMetadata({
    locale: "pt",
    title: service.title.pt,
    description: service.summary.pt,
    path: servicePath(id, "pt"),
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const id = serviceIdFromSlug(slug, "pt");
  if (!id) notFound();
  return <ServiceDetailPage locale="pt" service={getService(id)} />;
}
