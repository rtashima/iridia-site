import Image from "next/image";
import { ContactBand, Eyebrow, PageIntro, container } from "@/components/ui";
import { corporate } from "@/lib/services-content";
import { home, pages, ui } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import type { Locale } from "@/lib/site";

export function AboutPage({ locale }: { locale: Locale }) {
  const copy = pages.about;
  return (
    <>
      <PageIntro eyebrow={copy.label[locale]} title={copy.title[locale]} lede={copy.lead[locale]} />
      <section className="bg-ivory">
        <div className={`${container} grid items-start gap-12 py-16 lg:grid-cols-12 lg:py-20`}>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-navy">
              <Image
                src="/images/rafaela-tashima.jpg"
                alt={copy.portraitAlt[locale]}
                fill
                priority
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-cover object-[center_18%]"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl font-medium tracking-tight text-navy sm:text-4xl">{copy.name}</h2>
            <p className="mt-2 text-sm font-semibold text-steel">{copy.role[locale]}</p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink">
              {copy.bio[locale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {copy.credentials[locale].map((item) => (
                <li key={item} className="py-3 text-sm text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-white">
        <div className={`${container} py-16 sm:py-20`}>
          <Eyebrow>{copy.practiceLabel[locale]}</Eyebrow>
          <div className="mt-8 grid gap-px bg-line sm:grid-cols-2">
            {copy.practice[locale].map((item) => (
              <article key={item.title} className="bg-white p-6 sm:p-8">
                <h3 className="font-serif text-2xl font-medium text-navy">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-line bg-paper">
        <div className={`${container} grid gap-6 py-14 lg:grid-cols-12`}>
          <h2 className="font-serif text-2xl font-medium text-navy lg:col-span-4">{corporate.title[locale]}</h2>
          <p className="text-base leading-relaxed text-ink lg:col-span-8">{corporate.body[locale]}</p>
        </div>
      </section>
      <ContactBand title={home.ctaTitle[locale]} body={home.ctaBody[locale]} href={paths.contact[locale]} cta={ui.cta[locale]} />
    </>
  );
}
