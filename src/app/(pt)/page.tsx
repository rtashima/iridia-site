import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import { home } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  locale: "pt",
  title: home.title.pt,
  description: home.description.pt,
  path: paths.home.pt,
  absoluteTitle: true,
});

export default function Page() {
  return <HomePage locale="pt" />;
}
