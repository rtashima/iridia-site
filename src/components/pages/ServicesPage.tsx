import Link from "next/link";
import { ContactBand, Eyebrow, PageIntro, container } from "@/components/ui";
import { home, pages, ui } from "@/lib/dictionary";
import { paths, servicePath } from "@/lib/routes";
import { corporate, services } from "@/lib/services-content";
import type { Locale } from "@/lib/site";

export function ServicesPage({ locale }: { locale: Locale }) {
  return (
    <>
      <PageIntro eyebrow={pages.services.label[locale]} title={pages.services.title[locale]} lede={pages.services.lead[locale]} />
      <section className="bg-ivory">
        <div className={container}>
          <ol className="divide-y divide-line border-y border-line">
            {services.map((service, index) => (
              <li key={service.id}>
                <Link href={servicePath(service.id, locale)} className="group grid gap-4 py-8 sm:grid-cols-12 sm:py-10">
                  <p className="font-serif text-2xl text-royal sm:col-span-2">0{index + 1}</p>
                  <div className="sm:col-span-8">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-steel">{service.agency[locale]}</p>
                    <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-navy group-hover:text-royal">
                      {service.title[locale]}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mute">{service.summary[locale]}</p>
                  </div>
                  <p className="self-center text-sm font-semibold text-royal sm:col-span-2 sm:text-right">
                    {locale === "pt" ? "Abrir" : "Open"}
                  </p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id={locale === "pt" ? "estruturacao-societaria" : "corporate-structuring"} className="scroll-mt-24 bg-paper">
        <div className={`${container} grid gap-8 py-16 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Eyebrow>{corporate.kicker[locale]}</Eyebrow>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-navy">{corporate.title[locale]}</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base leading-relaxed text-ink">{corporate.body[locale]}</p>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-mute">
              {corporate.points[locale].map((point) => (
                <li key={point} className="border-t border-line pt-3">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <ContactBand title={home.ctaTitle[locale]} body={home.ctaBody[locale]} href={paths.contact[locale]} cta={ui.cta[locale]} />
    </>
  );
}
