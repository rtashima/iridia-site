import Image from "next/image";
import Link from "next/link";
import { container } from "@/components/ui";
import { home, pages, ui } from "@/lib/dictionary";
import { paths, servicePath } from "@/lib/routes";
import { services } from "@/lib/services-content";
import type { Locale } from "@/lib/site";

const buttonLight =
  "inline-flex items-center border border-white px-6 py-3 text-sm font-medium tracking-wide text-white hover:bg-white hover:text-obsidian";
const buttonDark =
  "inline-flex items-center border border-ink px-6 py-3 text-sm font-medium tracking-wide text-ink hover:bg-obsidian hover:text-white";

export function HomePage({ locale }: { locale: Locale }) {
  const leadershipId = locale === "pt" ? "lideranca" : "leadership";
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
            <a href="#areas" className={buttonLight}>
              {home.heroCta[locale]}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${container} max-w-4xl py-20 sm:py-28`}>
          <h2 className="font-medium leading-[1.08] tracking-display text-[clamp(2rem,3.6vw,3.25rem)]">
            {home.integratedTitle[locale]}
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-ink/85 sm:text-lg">
            {home.integrated[locale].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="areas" className="scroll-mt-24 bg-stone">
        <div className={`${container} py-20 sm:py-28`}>
          <h2 className="font-medium leading-[1.08] tracking-display text-[clamp(2rem,3.6vw,3.25rem)]">
            {home.areasTitle[locale]}
          </h2>
          <ol className="mt-12 border-t border-line">
            {home.areas[locale].map((area, index) => (
              <li key={area.title} className="border-b border-line">
                <Link
                  href={servicePath(services[index].id, locale)}
                  className="group grid gap-4 py-9 sm:grid-cols-12 sm:gap-8 sm:py-12"
                >
                  <span className="text-sm font-medium text-iris sm:col-span-1">0{index + 1}</span>
                  <h3 className="font-medium tracking-display text-2xl leading-tight text-ink transition-colors group-hover:text-iris sm:col-span-4 sm:text-3xl">
                    {area.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-mute sm:col-span-7">{area.body}</p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id={leadershipId} className="scroll-mt-24 bg-white">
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
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-iris">{home.leadershipLabel[locale]}</p>
            <h2 className="mt-4 font-medium tracking-display text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.08]">
              {home.leadershipName[locale]}
            </h2>
            <p className="mt-3 text-sm font-medium text-ink/70">{home.leadershipRole[locale]}</p>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-ink/85">{home.leadershipBio[locale]}</p>
            <div className="mt-8">
              <Link href={paths.about[locale]} className="border-b border-ink pb-0.5 text-sm font-medium">
                {home.leadershipLink[locale]}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-stone">
        <div className={`${container} grid gap-12 py-20 sm:grid-cols-2 sm:py-24`}>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-iris">{home.presenceLabel[locale]}</p>
            <p className="mt-4 max-w-md text-2xl font-medium tracking-display leading-snug">{home.presence[locale]}</p>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-iris">{home.languagesLabel[locale]}</p>
            <p className="mt-4 text-2xl font-medium tracking-display">{home.languages[locale]}</p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${container} flex flex-col gap-8 py-20 sm:flex-row sm:items-center sm:justify-between sm:py-28`}>
          <h2 className="font-medium leading-[1.05] tracking-display text-[clamp(2.1rem,4vw,3.5rem)]">{home.contactTitle[locale]}</h2>
          <Link href={paths.contact[locale]} className={buttonDark}>
            {ui.cta[locale]}
          </Link>
        </div>
      </section>
    </>
  );
}
