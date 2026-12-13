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
    <article className="bg-ivory">
      <header className="dark-surface bg-navy text-paper">
        <div className={`${container} py-16 sm:py-20`}>
          <h1 className="max-w-3xl font-serif text-4xl font-medium tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-mist">{updated}</p>
        </div>
      </header>
      <div className={`${container} py-12 sm:py-16`}>
        <div className="mx-auto max-w-3xl">
        <p className="text-base leading-relaxed text-ink">{intro}</p>
        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl font-medium text-navy">{section.heading}</h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-ink">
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
