import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/ServicesPage";
import { pages } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  locale: "pt",
  title: pages.services.title.pt,
  description: pages.services.description.pt,
  path: paths.services.pt,
});

export default function Page() {
  return <ServicesPage locale="pt" />;
}
