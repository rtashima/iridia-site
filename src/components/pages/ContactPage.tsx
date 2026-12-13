import { ContactForm } from "@/components/ContactForm";
import { container } from "@/components/ui";
import { pages } from "@/lib/dictionary";
import { site, type Locale } from "@/lib/site";

export function ContactPage({ locale }: { locale: Locale }) {
  const copy = pages.contact;
  return (
    <>
      <header className="bg-obsidian text-white">
        <div className={`${container} pb-16 pt-36 sm:pb-20`}>
          <h1 className="max-w-3xl font-medium leading-[1.05] tracking-display text-[clamp(2.5rem,5vw,4.25rem)]">{copy.title[locale]}</h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">{copy.lead[locale]}</p>
        </div>
      </header>
      <section className="bg-white">
        <div className={`${container} grid gap-16 py-16 lg:grid-cols-12 lg:py-24`}>
          <div className="lg:col-span-7">
            <ContactForm locale={locale} />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-iris">{copy.channels[locale]}</h2>
            <dl className="mt-6 border-t border-line">
              <div className="border-b border-line py-4">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">{copy.email[locale]}</dt>
                <dd className="mt-2">
                  <a className="break-all text-base text-ink" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-4">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">{copy.phone[locale]}</dt>
                <dd className="mt-2">
                  <a className="text-base text-ink" href={`tel:${site.phoneTel}`}>
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-4">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">{copy.whatsapp[locale]}</dt>
                <dd className="mt-2">
                  <a className="text-base text-ink" href={site.whatsapp}>
                    WhatsApp →
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-4">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">LinkedIn</dt>
                <dd className="mt-2">
                  <a className="text-base text-ink" href={site.linkedin}>
                    IRIDIA Consulting →
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">{copy.where[locale]}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink">{copy.whereValue[locale]}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
