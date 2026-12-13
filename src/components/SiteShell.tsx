import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { LanguageBanner } from "@/components/LanguageBanner";
import { ui } from "@/lib/dictionary";
import type { Locale } from "@/lib/site";

export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <>
      <JsonLd locale={locale} />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
      >
        {ui.skip[locale]}
      </a>
      <Header locale={locale} />
      <LanguageBanner locale={locale} />
      <main id="conteudo">{children}</main>
      <Footer locale={locale} />
    </>
  );
}
