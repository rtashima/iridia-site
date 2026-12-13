import Link from "next/link";
import { ArrowLink, container } from "@/components/ui";
import { ui } from "@/lib/dictionary";
import { paths, servicePath } from "@/lib/routes";
import { services, type ServiceContent } from "@/lib/services-content";
import type { Locale } from "@/lib/site";

export function ServiceDetailPage({ locale, service }: { locale: Locale; service: ServiceContent }) {
  const others = services.filter((item) => item.id !== service.id);
  return (
    <>
      <header className="bg-obsidian text-white">
        <div className={`${container} pb-16 pt-36 sm:pb-20`}>
          <p className="text-sm text-white/55">
            <Link href={paths.services[locale]} className="hover:text-white">
              {ui.backServices[locale]}
            </Link>
            <span aria-hidden>  /  </span>
            <span>{service.kicker[locale]}</span>
          </p>
          <h1 className="mt-6 max-w-4xl font-medium leading-[1.05] tracking-display text-[clamp(2.3rem,4.4vw,3.8rem)]">
            {service.title[locale]}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{service.lead[locale]}</p>
        </div>
      </header>
      <section className="bg-white">
        <div className={`${container} grid gap-16 py-16 lg:grid-cols-2 lg:py-24`}>
          <div>
            <h2 className="text-sm font-medium uppercase tracking-[0.16em] text-iris">{ui.context[locale]}</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              {service.context[locale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-medium uppercase tracking-[0.16em] text-iris">{service.approachTitle[locale]}</h2>
            <ol className="mt-6 border-t border-line">
              {service.approach[locale].map((item, index) => (
                <li key={item} className="border-b border-line py-4 text-sm leading-relaxed text-ink">
                  <span className="mr-3 text-iris">0{index + 1}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="bg-stone">
        <div className={`${container} py-16 sm:py-20`}>
          <h2 className="font-medium tracking-display text-3xl">{ui.deliverables[locale]}</h2>
          <ul className="mt-8 border-t border-line">
            {service.deliverables[locale].map((item) => (
              <li key={item} className="border-b border-line py-5 text-base leading-relaxed text-ink">
                {item}
              </li>
            ))}
          </ul>
          <h2 className="mt-16 font-medium tracking-display text-3xl">{ui.authorities[locale]}</h2>
          <dl className="mt-8 border-t border-line">
            {service.authorities[locale].map((authority) => (
              <div key={authority.name} className="grid gap-2 border-b border-line py-5 sm:grid-cols-12">
                <dt className="font-medium text-ink sm:col-span-4">{authority.name}</dt>
                <dd className="text-sm leading-relaxed text-mute sm:col-span-8">{authority.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="bg-white">
        <div className={`${container} py-16`}>
          <h2 className="text-sm font-medium uppercase tracking-[0.16em] text-iris">{ui.related[locale]}</h2>
          <ul className="mt-6 border-t border-line">
            {others.map((item) => (
              <li key={item.id} className="border-b border-line">
                <Link href={servicePath(item.id, locale)} className="flex items-baseline justify-between gap-6 py-5 text-sm">
                  <span className="font-medium text-ink">{item.title[locale]}</span>
                  <span className="shrink-0 text-mute">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <ArrowLink href={paths.contact[locale]}>{locale === "pt" ? "Fale com a IRIDIA" : "Talk to IRIDIA"}</ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
