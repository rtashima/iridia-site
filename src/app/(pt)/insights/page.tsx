import type { Metadata } from "next";
import { InsightsPage } from "@/components/pages/InsightsPage";
import { pages } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  locale: "pt",
  title: pages.insights.title.pt,
  description: pages.insights.description.pt,
  path: paths.insights.pt,
});

export default function Page() {
  return <InsightsPage locale="pt" />;
}
