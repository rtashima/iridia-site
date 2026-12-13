import Link from "next/link";
import { MdxBody } from "@/components/MdxBody";
import { container } from "@/components/ui";
import { ui } from "@/lib/dictionary";
import { formatDate } from "@/lib/format";
import { readingMinutes, type Insight } from "@/lib/insights";
import { paths } from "@/lib/routes";
import type { Locale } from "@/lib/site";

export function InsightArticlePage({ locale, insight }: { locale: Locale; insight: Insight }) {
  return (
    <article className="bg-ivory">
      <header className="dark-surface bg-navy text-paper">
        <div className={`${container} py-16 sm:py-20`}>
          <p className="text-sm text-mist">
            <Link href={paths.insights[locale]} className="hover:text-white">
              {ui.backInsights[locale]}
            </Link>
          </p>
          <p className="mt-6 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-mist">{insight.category}</p>
          <h1 className="mt-3 max-w-3xl font-serif text-[2rem] font-medium leading-[1.18] tracking-tight sm:text-5xl">
            {insight.title}
          </h1>
          <p className="mt-6 text-sm text-mist">
            {formatDate(insight.date, locale)} · {readingMinutes(insight.body)} {ui.minutes[locale]}
          </p>
        </div>
      </header>
      <div className={`${container} py-12 sm:py-16`}>
        <div className="mx-auto max-w-3xl">
          <MdxBody source={insight.body} />
          <p className="mt-12 border-t border-line pt-6 text-sm leading-relaxed text-mute">{ui.disclaimer[locale]}</p>
        </div>
      </div>
    </article>
  );
}
