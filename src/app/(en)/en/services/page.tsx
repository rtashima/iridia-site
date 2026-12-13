import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/ServicesPage";
import { pages } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  locale: "en",
  title: pages.services.title.en,
  description: pages.services.description.en,
  path: paths.services.en,
});

export default function Page() {
  return <ServicesPage locale="en" />;
}
