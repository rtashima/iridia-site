import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const container = "mx-auto w-full max-w-page px-5 sm:px-8 lg:px-12";

export const display =
  "font-medium tracking-display leading-[1.05] text-[clamp(2.75rem,5.5vw,4.75rem)]";

export function ArrowLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-sm font-medium tracking-wide ${light ? "text-white" : "text-ink"}`}
    >
      <span className="border-b border-current pb-0.5">{children}</span>
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
        <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </Link>
  );
}

export function PageHero({
  title,
  lede,
  image,
  imageAlt = "",
}: {
  title: string;
  lede: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <header className="relative flex min-h-[68vh] items-end bg-obsidian text-white">
      {image ? (
        <Image src={image} alt={imageAlt} fill priority className="object-cover" sizes="100vw" />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/45" />
      <div className={`${container} relative pb-16 pt-36`}>
        <h1 className="max-w-4xl font-medium tracking-display text-[clamp(2.4rem,4.6vw,4.15rem)] leading-[1.05]">{title}</h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">{lede}</p>
      </div>
    </header>
  );
}
