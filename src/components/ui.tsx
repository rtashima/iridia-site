import Link from "next/link";
import type { ReactNode } from "react";

export const container = "mx-auto w-full max-w-page px-5 sm:px-8 lg:px-10";

export function ButtonLink({
  href,
  children,
  tone = "navy",
}: {
  href: string;
  children: ReactNode;
  tone?: "navy" | "paper" | "ghost";
}) {
  const tones = {
    navy: "bg-navy text-paper hover:bg-navy-mid",
    paper: "bg-paper text-navy hover:bg-white",
    ghost: "border border-white/35 text-paper hover:border-white/80",
  };
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-5 py-3 text-sm font-semibold tracking-wide ${tones[tone]}`}
    >
      {children}
    </Link>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`text-[0.72rem] font-semibold uppercase tracking-[0.16em] ${light ? "text-mist" : "text-royal"}`}>
      {children}
    </p>
  );
}

export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="dark-surface bg-navy text-paper">
      <div className={`${container} py-16 sm:py-20 lg:py-24`}>
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl font-serif text-[2.1rem] font-medium leading-[1.15] tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">{lede}</p>
      </div>
    </header>
  );
}

export function ContactBand({
  title,
  body,
  href,
  cta,
}: {
  title: string;
  body: string;
  href: string;
  cta: string;
}) {
  return (
    <section className="dark-surface bg-navy text-paper">
      <div className={`${container} flex flex-col gap-8 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between`}>
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-mist">{body}</p>
        </div>
        <ButtonLink href={href} tone="paper">
          {cta}
        </ButtonLink>
      </div>
    </section>
  );
}
