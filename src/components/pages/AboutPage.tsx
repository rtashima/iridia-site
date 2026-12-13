import Image from "next/image";
import { ArrowLink, container } from "@/components/ui";
import { home, pages, ui } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import type { Locale } from "@/lib/site";

export function AboutPage({ locale }: { locale: Locale }) {
  const copy = pages.about;
  return (
    <>
      <header className="bg-obsidian text-white">
        <div className={`${container} pb-16 pt-36 sm:pb-20`}>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-iris">{copy.label[locale]}</p>
          <h1 className="mt-5 max-w-4xl font-medium leading-[1.05] tracking-display text-[clamp(2.5rem,5vw,4.25rem)]">
            {copy.title[locale]}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{copy.lead[locale]}</p>
        </div>
      </header>
      <section className="bg-white">
        <div className={`${container} grid items-start gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24`}>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-obsidian">
              <Image
                src="/images/rafaela-tashima.jpg"
                alt={copy.portraitAlt[locale]}
                fill
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover object-[center_18%]"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-medium tracking-display text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.08]">{copy.name}</h2>
            <p className="mt-3 text-sm font-medium text-ink/70">{copy.role[locale]}</p>
            <div className="mt-8 space-y-4 text-base leading-relaxed text-ink/85">
              {copy.bio[locale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-10 border-t border-line">
              {copy.credentials[locale].map((item) => (
                <li key={item} className="border-b border-line py-3 text-sm text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-stone">
        <div className={`${container} py-16 sm:py-20`}>
          <h2 className="font-medium tracking-display text-3xl">{copy.practiceLabel[locale]}</h2>
          <ol className="mt-8 border-t border-line">
            {copy.practice[locale].map((item, index) => (
              <li key={item.title} className="grid gap-3 border-b border-line py-7 sm:grid-cols-12 sm:gap-8">
                <span className="text-sm text-iris sm:col-span-2">0{index + 1}</span>
                <h3 className="text-xl font-medium tracking-display sm:col-span-4">{item.title}</h3>
                <p className="text-sm leading-relaxed text-mute sm:col-span-6">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-white">
        <div className={`${container} py-16`}>
          <ArrowLink href={paths.contact[locale]}>{ui.cta[locale]}</ArrowLink>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-mute">{home.statementBody[locale]}</p>
        </div>
      </section>
    </>
  );
}
