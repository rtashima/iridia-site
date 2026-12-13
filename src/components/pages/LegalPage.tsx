import { container } from "@/components/ui";
import type { LegalSection } from "@/lib/legal";

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <article className="bg-white">
      <header className="bg-obsidian text-white">
        <div className={`${container} pb-16 pt-36`}>
          <h1 className="max-w-3xl font-medium tracking-display text-4xl leading-[1.08] sm:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-white/55">{updated}</p>
        </div>
      </header>
      <div className={`${container} py-14`}>
        <div className="mx-auto max-w-3xl">
          <p className="text-base leading-relaxed text-ink">{intro}</p>
          <div className="mt-12 space-y-10">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-medium tracking-display text-2xl text-ink">{section.heading}</h2>
                <div className="mt-3 space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base leading-relaxed text-ink/85">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
