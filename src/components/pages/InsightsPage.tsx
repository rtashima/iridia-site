import Link from "next/link";
import { container } from "@/components/ui";
import { pages } from "@/lib/dictionary";
import { formatDate } from "@/lib/format";
import { getInsights } from "@/lib/insights";
import { insightPath } from "@/lib/routes";
import type { Locale } from "@/lib/site";

export function InsightsPage({ locale }: { locale: Locale }) {
  const notes = getInsights(locale);
  return (
    <>
      <header className="bg-obsidian text-white">
        <div className={`${container} pb-16 pt-36`}>
          <h1 className="font-medium tracking-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.05]">{pages.insights.title[locale]}</h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">{pages.insights.lead[locale]}</p>
        </div>
      </header>
      <section className="bg-white">
        <div className={container}>
          <ul className="border-t border-line">
            {notes.map((note) => (
              <li key={note.slug} className="border-b border-line">
                <Link href={insightPath(note.slug, locale)} className="group grid gap-3 py-8 sm:grid-cols-12 sm:gap-8">
                  <div className="sm:col-span-3">
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-iris">{note.category}</p>
                    <p className="mt-2 text-sm text-mute">{formatDate(note.date, locale)}</p>
                  </div>
                  <div className="sm:col-span-9">
                    <h2 className="font-medium tracking-display text-2xl leading-tight text-ink group-hover:text-iris sm:text-3xl">
                      {note.title}
                    </h2>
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
