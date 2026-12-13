import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import { home } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  locale: "en",
  title: home.title.en,
  description: home.description.en,
  path: paths.home.en,
  absoluteTitle: true,
});

export default function Page() {
  return <HomePage locale="en" />;
}
