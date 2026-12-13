import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";
import { pages } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  locale: "pt",
  title: pages.about.title.pt,
  description: pages.about.description.pt,
  path: paths.about.pt,
});

export default function Page() {
  return <AboutPage locale="pt" />;
}
