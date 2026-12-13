import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/LegalPage";
import { legal } from "@/lib/legal";
import { buildMetadata } from "@/lib/seo";

const page = legal.privacy;

export const metadata: Metadata = buildMetadata({
  locale: "en",
  title: page.title.en,
  description: page.description.en,
  path: page.path.en,
});

export default function Page() {
  return (
    <LegalPage
      title={page.title.en}
      updated={page.updatedLabel.en}
      intro={page.intro.en}
      sections={page.sections.en}
    />
  );
}
