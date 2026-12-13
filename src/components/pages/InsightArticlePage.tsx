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
    <article className="bg-white">
      <header className="bg-obsidian text-white">
        <div className={`${container} pb-16 pt-36`}>
          <p className="text-sm text-white/55">
            <Link href={paths.insights[locale]} className="hover:text-white">
              {ui.backInsights[locale]}
            </Link>
          </p>
          <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.16em] text-iris">{insight.category}</p>
          <h1 className="mt-4 max-w-3xl font-medium leading-[1.08] tracking-display text-[clamp(2rem,4vw,3.4rem)]">{insight.title}</h1>
          <p className="mt-6 text-sm text-white/55">
            {formatDate(insight.date, locale)} · {readingMinutes(insight.body)} {ui.minutes[locale]}
          </p>
        </div>
      </header>
      <div className={`${container} py-14`}>
        <div className="mx-auto max-w-3xl">
          <MdxBody source={insight.body} />
          <p className="mt-12 border-t border-line pt-6 text-sm leading-relaxed text-mute">{ui.disclaimer[locale]}</p>
        </div>
      </div>
    </article>
  );
}
