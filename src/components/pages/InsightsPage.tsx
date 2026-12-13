import Link from "next/link";
import { PageIntro, container } from "@/components/ui";
import { pages } from "@/lib/dictionary";
import { formatDate } from "@/lib/format";
import { getInsights } from "@/lib/insights";
import { insightPath } from "@/lib/routes";
import type { Locale } from "@/lib/site";

export function InsightsPage({ locale }: { locale: Locale }) {
  const notes = getInsights(locale);
  return (
    <>
      <PageIntro eyebrow={pages.insights.label[locale]} title={pages.insights.title[locale]} lede={pages.insights.lead[locale]} />
      <section className="bg-ivory">
        <div className={container}>
          <ul className="divide-y divide-line border-y border-line">
            {notes.map((note) => (
              <li key={note.slug}>
                <Link href={insightPath(note.slug, locale)} className="group grid gap-3 py-8 sm:grid-cols-12 sm:gap-6">
                  <div className="sm:col-span-3">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-steel">{note.category}</p>
                    <p className="mt-2 text-sm text-mute">{formatDate(note.date, locale)}</p>
                  </div>
                  <div className="sm:col-span-9">
                    <h2 className="font-serif text-2xl font-medium tracking-tight text-navy group-hover:text-royal">{note.title}</h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mute">{note.description}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
