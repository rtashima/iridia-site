import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";
import { pages } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  locale: "en",
  title: pages.about.title.en,
  description: pages.about.description.en,
  path: paths.about.en,
});

export default function Page() {
  return <AboutPage locale="en" />;
}
