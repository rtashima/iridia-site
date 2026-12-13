import Image from "next/image";
import Link from "next/link";
import { container } from "@/components/ui";
import { pages, ui } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import type { Locale } from "@/lib/site";

function RecordList({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="mt-10">
      <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-iris">{label}</h3>
      <ul className="mt-4 border-t border-line">
        {items.map((item) => (
          <li key={item} className="border-b border-line py-3 text-sm leading-relaxed text-ink">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const copy = pages.about;
  return (
    <article className="bg-white">
      <header className="bg-obsidian text-white">
        <div className={`${container} pb-16 pt-36 sm:pb-20`}>
          <h1 className="max-w-4xl font-medium leading-[1.05] tracking-display text-[clamp(2.5rem,5vw,4.25rem)]">{copy.name}</h1>
          <p className="mt-4 text-base text-white/75 sm:text-lg">{copy.role[locale]}</p>
        </div>
      </header>
      <div className={`${container} grid items-start gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24`}>
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-obsidian">
            <Image
              src="/images/rafaela-tashima.jpg"
              alt={copy.portraitAlt[locale]}
              fill
              priority
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover object-[center_18%]"
            />
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="space-y-5 text-base leading-relaxed text-ink/85">
            {copy.paragraphs[locale].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <RecordList label={copy.educationLabel[locale]} items={copy.education[locale]} />
          <RecordList label={copy.ongoingLabel[locale]} items={copy.ongoing[locale]} />
          <RecordList label={copy.barLabel[locale]} items={copy.bar[locale]} />
          <div className="mt-12">
            <Link
              href={paths.contact[locale]}
              className="inline-flex items-center border border-ink px-6 py-3 text-sm font-medium tracking-wide text-ink hover:bg-obsidian hover:text-white"
            >
              {ui.cta[locale]}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
