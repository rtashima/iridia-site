import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/ContactPage";
import { pages } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  locale: "pt",
  title: pages.contact.title.pt,
  description: pages.contact.description.pt,
  path: paths.contact.pt,
});

export default function Page() {
  return <ContactPage locale="pt" />;
}
