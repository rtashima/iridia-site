import Image from "next/image";
import Link from "next/link";
import { ContactBand, Eyebrow, container } from "@/components/ui";
import { home, pages, sectors, ui } from "@/lib/dictionary";
import { getInsights } from "@/lib/insights";
import { formatDate } from "@/lib/format";
import { insightPath, paths, servicePath } from "@/lib/routes";
import { corporate, services } from "@/lib/services-content";
import type { Locale } from "@/lib/site";

export function HomePage({ locale }: { locale: Locale }) {
  const notes = getInsights(locale).slice(0, 4);
  return (
    <>
      <section className="dark-surface bg-navy text-paper">
        <div className={`${container} grid gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:py-28`}>
          <div className="lg:col-span-7">
            <h1 className="font-serif text-[1.85rem] font-medium leading-[1.18] tracking-tight sm:text-4xl lg:text-[2.7rem] lg:leading-[1.14]">
              {home.h1[locale]}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">{home.lead[locale]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={paths.contact[locale]}
                className="inline-flex items-center whitespace-nowrap rounded-sm bg-paper px-5 py-3 text-sm font-semibold text-navy hover:bg-white"
              >
                {ui.cta[locale]}
              </Link>
              <Link
                href={paths.services[locale]}
                className="inline-flex items-center whitespace-nowrap rounded-sm border border-white/35 px-5 py-3 text-sm font-semibold text-paper hover:border-white/80"
              >
                {home.secondary[locale]}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-mist">{home.domainsLabel[locale]}</p>
            <ol className="mt-2 divide-y divide-white/15">
              {services.map((service, index) => (
                <li key={service.id}>
                  <Link href={servicePath(service.id, locale)} className="group block py-4">
                    <span className="text-[0.72rem] font-semibold tracking-[0.14em] text-mist">
                      0{index + 1} · {service.agency[locale]}
                    </span>
                    <span className="mt-1 block font-serif text-xl text-paper group-hover:text-white">
                      {service.title[locale]}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className={`${container} py-16 sm:py-20`}>
          <Eyebrow>{home.deliverablesLabel[locale]}</Eyebrow>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl font-medium tracking-tight text-navy sm:text-4xl">
            {home.deliverablesTitle[locale]}
          </h2>
          <ol className="mt-10 grid gap-px bg-line sm:grid-cols-2">
            {home.deliverables[locale].map((item, index) => (
              <li key={item} className="bg-paper p-6 sm:p-8">
                <span className="font-serif text-2xl text-royal">0{index + 1}</span>
                <p className="mt-4 text-base leading-relaxed text-ink">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ivory">
        <div className={`${container} py-16 sm:py-20`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>{home.sectorsLabel[locale]}</Eyebrow>
              <h2 className="mt-3 max-w-xl font-serif text-3xl font-medium tracking-tight text-navy sm:text-4xl">
                {home.sectorsTitle[locale]}
              </h2>
            </div>
            <Link href={paths.sectors[locale]} className="text-sm font-semibold text-royal underline decoration-royal/30 underline-offset-4">
              {home.sectorsLink[locale]}
            </Link>
          </div>
          <div className="mt-10 grid gap-px bg-line sm:grid-cols-2">
            {sectors.map((sector) => (
              <article key={sector.title.pt} className="bg-ivory p-6 sm:p-8">
                <h3 className="font-serif text-2xl font-medium text-navy">{sector.title[locale]}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{sector.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${container} grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden bg-navy lg:mx-0">
              <Image
                src="/images/rafaela-tashima.jpg"
                alt={pages.about.portraitAlt[locale]}
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover object-[center_18%]"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <Eyebrow>{home.founderLabel[locale]}</Eyebrow>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-navy sm:text-4xl">
              {pages.about.name}
            </h2>
            <p className="mt-2 text-sm font-semibold text-steel">{home.founderRole[locale]}</p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink">
              {pages.about.bio[locale].slice(0, 2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-6 space-y-1 text-sm text-mute">
              {pages.about.credentials[locale].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link
              href={paths.about[locale]}
              className="mt-8 inline-block text-sm font-semibold text-royal underline decoration-royal/30 underline-offset-4"
            >
              {home.founderLink[locale]}
            </Link>
          </div>
        </div>
      </section>

      <section id={locale === "pt" ? "estruturacao-societaria" : "corporate-structuring"} className="scroll-mt-24 border-y border-line bg-paper">
        <div className={`${container} grid gap-8 py-14 lg:grid-cols-12 lg:items-start`}>
          <div className="lg:col-span-4">
            <Eyebrow>{corporate.kicker[locale]}</Eyebrow>
            <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-navy sm:text-3xl">
              {corporate.title[locale]}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base leading-relaxed text-ink">{corporate.body[locale]}</p>
            <ul className="mt-6 space-y-2 text-sm leading-relaxed text-mute">
              {corporate.points[locale].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className={`${container} py-16 sm:py-20`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>{home.insightsLabel[locale]}</Eyebrow>
              <h2 className="mt-3 max-w-xl font-serif text-3xl font-medium tracking-tight text-navy sm:text-4xl">
                {home.insightsTitle[locale]}
              </h2>
            </div>
            <Link href={paths.insights[locale]} className="text-sm font-semibold text-royal underline decoration-royal/30 underline-offset-4">
              {ui.allInsights[locale]}
            </Link>
          </div>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {notes.map((note) => (
              <li key={note.slug}>
                <Link href={insightPath(note.slug, locale)} className="group grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-steel sm:col-span-3">
                    {note.category}
                  </p>
                  <div className="sm:col-span-7">
                    <h3 className="font-serif text-xl font-medium text-navy group-hover:text-royal">{note.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mute">{note.description}</p>
                  </div>
                  <p className="text-sm text-mute sm:col-span-2 sm:text-right">{formatDate(note.date, locale)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand title={home.ctaTitle[locale]} body={home.ctaBody[locale]} href={paths.contact[locale]} cta={ui.cta[locale]} />
    </>
  );
}
