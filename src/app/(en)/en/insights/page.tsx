import type { Metadata } from "next";
import { InsightsPage } from "@/components/pages/InsightsPage";
import { pages } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  locale: "en",
  title: pages.insights.title.en,
  description: pages.insights.description.en,
  path: paths.insights.en,
});

export default function Page() {
  return <InsightsPage locale="en" />;
}
