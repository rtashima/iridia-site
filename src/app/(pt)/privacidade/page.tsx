import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/LegalPage";
import { legal } from "@/lib/legal";
import { buildMetadata } from "@/lib/seo";

const page = legal.privacy;

export const metadata: Metadata = buildMetadata({
  locale: "pt",
  title: page.title.pt,
  description: page.description.pt,
  path: page.path.pt,
});

export default function Page() {
  return (
    <LegalPage
      title={page.title.pt}
      updated={page.updatedLabel.pt}
      intro={page.intro.pt}
      sections={page.sections.pt}
    />
  );
}
