import Link from "next/link";
import { PageHero, container } from "@/components/ui";
import { home, pages, ui } from "@/lib/dictionary";
import { paths, servicePath } from "@/lib/routes";
import { services } from "@/lib/services-content";
import type { Locale } from "@/lib/site";

export function ServicesPage({ locale }: { locale: Locale }) {
  return (
    <>
      <PageHero
        title={pages.services.title[locale]}
        lede={pages.services.lead[locale]}
        image="/images/terminal-glass.jpg"
        imageAlt=""
      />
      <section className="bg-white">
        <div className={container}>
          <ol className="border-t border-line">
            {services.map((service, index) => (
              <li key={service.id} className="border-b border-line">
                <Link href={servicePath(service.id, locale)} className="group grid gap-4 py-10 sm:grid-cols-12 sm:gap-8 sm:py-14">
                  <span className="text-sm font-medium text-iris sm:col-span-2">0{index + 1}</span>
                  <div className="sm:col-span-7">
                    <h2 className="font-medium tracking-display text-3xl leading-tight text-ink transition-colors group-hover:text-iris sm:text-4xl">
                      {service.title[locale]}
                    </h2>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-mute">{service.summary[locale]}</p>
                  </div>
                  <p className="self-end text-sm font-medium text-ink sm:col-span-3 sm:text-right">
                    {locale === "pt" ? "Abrir →" : "Open →"}
                  </p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-stone">
        <div className={`${container} flex flex-col gap-8 py-16 sm:flex-row sm:items-end sm:justify-between`}>
          <h2 className="font-medium tracking-display text-3xl">{home.contactTitle[locale]}</h2>
          <Link
            href={paths.contact[locale]}
            className="inline-flex items-center border border-ink px-6 py-3 text-sm font-medium tracking-wide text-ink hover:bg-obsidian hover:text-white"
          >
            {ui.cta[locale]}
          </Link>
        </div>
      </section>
    </>
  );
}
