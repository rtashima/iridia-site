import { ArrowLink, PageHero, container } from "@/components/ui";
import { pages, sectors, ui } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import type { Locale } from "@/lib/site";

export function SectorsPage({ locale }: { locale: Locale }) {
  return (
    <>
      <PageHero title={pages.sectors.title[locale]} lede={pages.sectors.lead[locale]} image="/images/terminal-glass.jpg" imageAlt="" />
      <section className="bg-white">
        <div className={container}>
          <ol className="border-t border-line">
            {sectors.map((sector, index) => (
              <li key={sector.title.en} className="grid gap-4 border-b border-line py-12 sm:grid-cols-12 sm:gap-8">
                <p className="text-sm font-medium text-iris sm:col-span-2">0{index + 1}</p>
                <div className="sm:col-span-10">
                  <h2 className="font-medium tracking-display text-3xl leading-tight sm:text-4xl">{sector.title[locale]}</h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-mute">{sector.body[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="py-14">
            <ArrowLink href={paths.contact[locale]}>{ui.cta[locale]}</ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
