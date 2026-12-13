import { ArrowLink, container } from "@/components/ui";
import { ui } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import type { Locale } from "@/lib/site";

export function NotFoundView({ locale }: { locale: Locale }) {
  return (
    <section className="bg-obsidian text-white">
      <div className={`${container} py-40`}>
        <h1 className="max-w-xl font-medium tracking-display text-4xl leading-[1.08]">{ui.notFoundTitle[locale]}</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">{ui.notFoundBody[locale]}</p>
        <div className="mt-8">
          <ArrowLink href={paths.home[locale]} light>
            {ui.homeLink[locale]}
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
