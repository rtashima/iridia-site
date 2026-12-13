import type { Metadata } from "next";
import { SectorsPage } from "@/components/pages/SectorsPage";
import { pages } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  locale: "en",
  title: pages.sectors.title.en,
  description: pages.sectors.description.en,
  path: paths.sectors.en,
});

export default function Page() {
  return <SectorsPage locale="en" />;
}
