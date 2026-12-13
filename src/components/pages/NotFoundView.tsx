import Link from "next/link";
import { ui } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import type { Locale } from "@/lib/site";

export function NotFoundView({ locale }: { locale: Locale }) {
  return (
    <section className="bg-ivory">
      <div className="mx-auto w-full max-w-page px-5 py-24 sm:px-8 lg:px-10">
        <h1 className="max-w-xl font-serif text-4xl font-medium tracking-tight text-navy">{ui.notFoundTitle[locale]}</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-mute">{ui.notFoundBody[locale]}</p>
        <Link
          href={paths.home[locale]}
          className="mt-8 inline-flex items-center whitespace-nowrap rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-paper"
        >
          {ui.homeLink[locale]}
        </Link>
      </div>
    </section>
  );
}
