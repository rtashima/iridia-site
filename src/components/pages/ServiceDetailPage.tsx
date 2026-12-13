import Link from "next/link";
import { ContactBand, Eyebrow, container } from "@/components/ui";
import { home, ui } from "@/lib/dictionary";
import { paths, servicePath } from "@/lib/routes";
import { services, type ServiceContent } from "@/lib/services-content";
import type { Locale } from "@/lib/site";

export function ServiceDetailPage({ locale, service }: { locale: Locale; service: ServiceContent }) {
  const others = services.filter((item) => item.id !== service.id);
  return (
    <>
      <header className="dark-surface bg-navy text-paper">
        <div className={`${container} py-16 sm:py-20 lg:py-24`}>
          <p className="text-sm text-mist">
            <Link href={paths.services[locale]} className="hover:text-white">
              {ui.backServices[locale]}
            </Link>
            <span aria-hidden> / </span>
            <span>{service.title[locale]}</span>
          </p>
          <Eyebrow light>{service.agency[locale]}</Eyebrow>
          <h1 className="mt-4 max-w-3xl font-serif text-[2.1rem] font-medium leading-[1.15] tracking-tight sm:text-5xl">
            {service.title[locale]}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">{service.lead[locale]}</p>
        </div>
      </header>

      <section className="bg-ivory">
        <div className={`${container} grid gap-12 py-16 lg:grid-cols-2 lg:py-20`}>
          <div>
            <h2 className="font-serif text-3xl font-medium text-navy">{ui.context[locale]}</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink">
              {service.context[locale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-medium text-navy">{service.approachTitle[locale]}</h2>
            <ol className="mt-5 space-y-4">
              {service.approach[locale].map((item, index) => (
                <li key={item} className="border-t border-line pt-4 text-sm leading-relaxed text-ink">
                  <span className="mr-3 font-serif text-royal">0{index + 1}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${container} py-16 sm:py-20`}>
          <h2 className="font-serif text-3xl font-medium text-navy">{ui.deliverables[locale]}</h2>
          <ul className="mt-8 grid gap-px bg-line sm:grid-cols-2">
            {service.deliverables[locale].map((item) => (
              <li key={item} className="bg-white p-6 text-sm leading-relaxed text-ink sm:p-8">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-paper">
        <div className={`${container} py-16 sm:py-20`}>
          <h2 className="font-serif text-3xl font-medium text-navy">{ui.authorities[locale]}</h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {service.authorities[locale].map((authority) => (
              <div key={authority.name} className="grid gap-2 py-5 sm:grid-cols-12">
                <dt className="font-semibold text-navy sm:col-span-4">{authority.name}</dt>
                <dd className="text-sm leading-relaxed text-mute sm:col-span-8">{authority.note}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-14 font-serif text-2xl font-medium text-navy">{ui.related[locale]}</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {others.map((item) => (
              <li key={item.id}>
                <Link href={servicePath(item.id, locale)} className="flex items-baseline justify-between gap-4 py-4 text-sm">
                  <span className="font-medium text-navy">{item.title[locale]}</span>
                  <span className="shrink-0 text-steel">{item.agency[locale]}</span>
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
