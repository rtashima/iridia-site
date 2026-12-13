import { ContactForm } from "@/components/ContactForm";
import { PageIntro, container } from "@/components/ui";
import { pages } from "@/lib/dictionary";
import { site, type Locale } from "@/lib/site";

export function ContactPage({ locale }: { locale: Locale }) {
  const copy = pages.contact;
  return (
    <>
      <PageIntro eyebrow={copy.label[locale]} title={copy.title[locale]} lede={copy.lead[locale]} />
      <section className="bg-ivory">
        <div className={`${container} grid gap-12 py-16 lg:grid-cols-12 lg:py-20`}>
          <div className="order-2 lg:order-1 lg:col-span-7">
            <ContactForm locale={locale} />
          </div>
          <aside className="order-1 lg:order-2 lg:col-span-5">
            <h2 className="font-serif text-2xl font-medium text-navy">{copy.channels[locale]}</h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              <div className="py-4">
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-steel">{copy.email[locale]}</dt>
                <dd className="mt-1">
                  <a className="break-all text-base text-navy underline decoration-royal/30 underline-offset-4" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-steel">{copy.phone[locale]}</dt>
                <dd className="mt-1">
                  <a className="text-base text-navy underline decoration-royal/30 underline-offset-4" href={`tel:${site.phoneTel}`}>
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-steel">{copy.whatsapp[locale]}</dt>
                <dd className="mt-2">
                  <a
                    href={site.whatsapp}
                    className="inline-flex items-center whitespace-nowrap rounded-sm bg-navy px-4 py-2.5 text-sm font-semibold text-paper hover:bg-navy-mid"
                  >
                    WhatsApp
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-steel">{copy.where[locale]}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink">{copy.whereValue[locale]}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
