import { ContactBand, PageIntro, container } from "@/components/ui";
import { home, pages, sectors, ui } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import type { Locale } from "@/lib/site";

export function SectorsPage({ locale }: { locale: Locale }) {
  return (
    <>
      <PageIntro eyebrow={pages.sectors.label[locale]} title={pages.sectors.title[locale]} lede={pages.sectors.lead[locale]} />
      <section className="bg-ivory">
        <div className={container}>
          <ol className="divide-y divide-line border-y border-line">
            {sectors.map((sector, index) => (
              <li key={sector.title.pt} className="grid gap-4 py-10 sm:grid-cols-12">
                <p className="font-serif text-2xl text-royal sm:col-span-2">0{index + 1}</p>
                <div className="sm:col-span-10">
                  <h2 className="font-serif text-3xl font-medium tracking-tight text-navy">{sector.title[locale]}</h2>
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink">{sector.body[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ContactBand title={home.ctaTitle[locale]} body={home.ctaBody[locale]} href={paths.contact[locale]} cta={ui.cta[locale]} />
    </>
  );
}
