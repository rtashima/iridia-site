import type { Metadata } from "next";
import { SectorsPage } from "@/components/pages/SectorsPage";
import { pages } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  locale: "pt",
  title: pages.sectors.title.pt,
  description: pages.sectors.description.pt,
  path: paths.sectors.pt,
});

export default function Page() {
  return <SectorsPage locale="pt" />;
}
