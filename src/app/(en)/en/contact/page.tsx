import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/ContactPage";
import { pages } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  locale: "en",
  title: pages.contact.title.en,
  description: pages.contact.description.en,
  path: paths.contact.en,
});

export default function Page() {
  return <ContactPage locale="en" />;
}
