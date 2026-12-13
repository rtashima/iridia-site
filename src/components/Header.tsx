"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { Logo } from "@/components/Logo";
import { nav, ui } from "@/lib/dictionary";
import { paths, translatePath } from "@/lib/routes";
import type { Locale } from "@/lib/site";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

function scrolled() {
  return window.scrollY > 8;
}

function active(pathname: string, href: string) {
  if (href === "/" || href === "/en") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname() || (locale === "pt" ? "/" : "/en");
  const solid = useSyncExternalStore(subscribe, scrolled, () => false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const menuId = useId();
  const other = translatePath(pathname);
  const home = paths.home[locale];
  const contact = paths.contact[locale];

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenPath(null);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const links = [
    { href: paths.about[locale], label: locale === "pt" ? "Sobre a IRIDIA" : "About IRIDIA" },
    { href: paths.services[locale], label: locale === "pt" ? "Áreas de atuação" : "Practice Areas" },
    {
      href: `${paths.home[locale]}#${locale === "pt" ? "lideranca" : "leadership"}`,
      label: locale === "pt" ? "Liderança" : "Leadership",
    },
    ...nav
      .filter((item) => item.key === "insights")
      .map((item) => ({ href: paths[item.key][locale], label: item.label[locale] })),
    { href: contact, label: locale === "pt" ? "Contato" : "Contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid || open ? "bg-obsidian" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.75rem] w-full max-w-page items-center gap-6 px-5 sm:px-8 lg:px-12">
        <Link href={home} className="shrink-0" aria-label="IRIDIA">
          <Logo tone="reverse" className="h-8 w-auto" />
        </Link>
        <nav className="ml-auto hidden items-center gap-8 lg:flex" aria-label={locale === "pt" ? "Principal" : "Primary"}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active(pathname, link.href) ? "page" : undefined}
              className={`text-[13px] font-medium tracking-wide ${
                active(pathname, link.href) ? "text-white" : "text-white/65 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <span className="h-3 w-px bg-white/25" aria-hidden />
          <span className="flex items-center gap-2 text-[12px] font-medium tracking-[0.14em]" aria-label={ui.language[locale]}>
            <Link href={locale === "pt" ? pathname : other} hrefLang="pt-BR" className={locale === "pt" ? "text-white" : "text-white/45 hover:text-white"}>
              PT
            </Link>
            <span className="text-white/30">|</span>
            <Link href={locale === "en" ? pathname : other} hrefLang="en" className={locale === "en" ? "text-white" : "text-white/45 hover:text-white"}>
              EN
            </Link>
          </span>
        </nav>
        <button
          type="button"
          className="ml-auto inline-flex h-11 w-11 items-center justify-center text-white lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? ui.close[locale] : ui.menu[locale]}
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.4" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.4" />
            )}
          </svg>
        </button>
      </div>
      {open ? (
        <nav id={menuId} className="fixed inset-0 top-[4.75rem] z-40 overflow-y-auto bg-obsidian lg:hidden" aria-label={locale === "pt" ? "Menu" : "Menu"}>
          <div className="flex flex-col px-6 pb-16 pt-6">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="border-t border-white/15 py-5 text-[1.75rem] font-medium tracking-display text-white">
                {link.label}
              </Link>
            ))}
            <div className="mt-8 flex gap-6 text-sm font-medium tracking-[0.14em]">
              <Link href={locale === "pt" ? pathname : other} hrefLang="pt-BR" className={locale === "pt" ? "text-white" : "text-white/50"}>
                PT
              </Link>
              <Link href={locale === "en" ? pathname : other} hrefLang="en" className={locale === "en" ? "text-white" : "text-white/50"}>
                EN
              </Link>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
