import Image from "next/image";
import Link from "next/link";
import { ArrowLink, container } from "@/components/ui";
import { home, pages, sectors, ui } from "@/lib/dictionary";
import { formatDate } from "@/lib/format";
import { getInsights } from "@/lib/insights";
import { insightPath, paths, servicePath } from "@/lib/routes";
import { services } from "@/lib/services-content";
import type { Locale } from "@/lib/site";

export function HomePage({ locale }: { locale: Locale }) {
  const notes = getInsights(locale).slice(0, 4);
  return (
    <>
      <section className="relative flex min-h-[92vh] items-end bg-obsidian text-white">
        <Image
          src="/images/hero-apron.jpg"
          alt=""
          fill
          priority
          className="object-cover object-[center_40%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/50" />
        <div className={`${container} relative pb-16 pt-36 sm:pb-20`}>
          <h1 className="max-w-5xl font-medium leading-[1.05] tracking-display text-[clamp(2.75rem,5.5vw,4.75rem)]">
            {home.h1[locale]}
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{home.lead[locale]}</p>
          <div className="mt-10">
            <ArrowLink href={paths.contact[locale]} light>
              {ui.cta[locale]}
            </ArrowLink>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${container} py-20 sm:py-28`}>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-iris">{home.domainsLabel[locale]}</p>
          <ol className="mt-10 border-t border-line">
            {services.map((service, index) => (
              <li key={service.id} className="border-b border-line">
                <Link href={servicePath(service.id, locale)} className="group grid gap-4 py-9 sm:grid-cols-12 sm:items-start sm:gap-8 sm:py-12">
                  <span className="text-sm font-medium text-iris sm:col-span-2">0{index + 1}</span>
                  <h2 className="font-medium tracking-display text-[1.65rem] leading-tight text-ink transition-colors group-hover:text-iris sm:col-span-6 sm:text-3xl">
                    {service.title[locale]}
                  </h2>
                  <p className="text-sm leading-relaxed text-mute sm:col-span-4">{service.summary[locale]}</p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-stone">
        <div className={`${container} grid items-end gap-10 py-20 sm:py-28 lg:grid-cols-12`}>
          <h2 className="font-medium leading-[1.05] tracking-display text-[clamp(2.2rem,4vw,3.6rem)] text-ink lg:col-span-7">
            {home.statement[locale]}
          </h2>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-ink/80">{home.statementBody[locale]}</p>
            <div className="mt-8">
              <ArrowLink href={paths.about[locale]}>{home.founderLink[locale]}</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-obsidian text-white">
        <Image src="/images/wing-geometry.jpg" alt="" fill className="object-cover opacity-30" sizes="100vw" />
        <div className="absolute inset-0 bg-obsidian/75" />
        <div className={`${container} relative py-20 sm:py-28`}>
          <div className="flex items-end justify-between gap-6">
            <h2 className="max-w-xl font-medium tracking-display text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.08]">
              {pages.sectors.title[locale]}
            </h2>
            <ArrowLink href={paths.sectors[locale]} light>
              {home.sectorsLink[locale]}
            </ArrowLink>
          </div>
          <ol className="mt-12 border-t border-white/15">
            {sectors.map((sector, index) => (
              <li key={sector.title.en} className="grid gap-3 border-b border-white/15 py-8 sm:grid-cols-12 sm:gap-8">
                <span className="text-sm text-iris sm:col-span-2">0{index + 1}</span>
                <h3 className="text-2xl font-medium tracking-display sm:col-span-4">{sector.title[locale]}</h3>
                <p className="text-sm leading-relaxed text-white/65 sm:col-span-6">{sector.body[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${container} grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-obsidian">
              <Image
                src="/images/rafaela-tashima.jpg"
                alt={pages.about.portraitAlt[locale]}
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover object-[center_18%]"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-iris">{home.founderLabel[locale]}</p>
            <h2 className="mt-4 font-medium tracking-display text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.08]">
              {pages.about.name}
            </h2>
            <p className="mt-3 text-sm font-medium text-ink/70">{home.founderRole[locale]}</p>
            <div className="mt-8 max-w-xl space-y-4 text-base leading-relaxed text-ink/85">
              {pages.about.bio[locale].slice(0, 2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8">
              <ArrowLink href={paths.about[locale]}>{home.founderLink[locale]}</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-stone">
        <div className={`${container} py-20 sm:py-24`}>
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-medium tracking-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.08]">{home.insightsTitle[locale]}</h2>
            <ArrowLink href={paths.insights[locale]}>{ui.allInsights[locale]}</ArrowLink>
          </div>
          <ul className="mt-10 border-t border-line">
            {notes.map((note) => (
              <li key={note.slug} className="border-b border-line">
                <Link href={insightPath(note.slug, locale)} className="group grid gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-iris sm:col-span-3">{note.category}</p>
                  <h3 className="text-xl font-medium tracking-display text-ink group-hover:text-iris sm:col-span-6">{note.title}</h3>
                  <p className="text-sm text-mute sm:col-span-3 sm:text-right">{formatDate(note.date, locale)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${container} flex flex-col gap-8 py-20 sm:flex-row sm:items-end sm:justify-between sm:py-28`}>
          <h2 className="max-w-3xl font-medium leading-[1.05] tracking-display text-[clamp(2.1rem,4vw,3.5rem)]">{home.ctaTitle[locale]}</h2>
          <ArrowLink href={paths.contact[locale]}>{ui.cta[locale]}</ArrowLink>
        </div>
      </section>
    </>
  );
}
