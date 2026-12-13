"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Logo } from "@/components/Logo";
import { nav, ui } from "@/lib/dictionary";
import { paths, translatePath } from "@/lib/routes";
import type { Locale } from "@/lib/site";

function active(pathname: string, href: string) {
  if (href === "/" || href === "/en") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname() || (locale === "pt" ? "/" : "/en");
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

  const links = nav.map((item) => ({
    href: paths[item.key][locale],
    label: item.label[locale],
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-page items-center gap-3 px-5 sm:px-8 lg:gap-8 lg:px-10">
        <Link href={home} className="shrink-0" aria-label="IRIDIA">
          <Logo className="h-8 w-auto sm:h-9" />
        </Link>

        <nav className="ml-8 hidden flex-1 items-center gap-7 lg:flex" aria-label={locale === "pt" ? "Principal" : "Primary"}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active(pathname, link.href) ? "page" : undefined}
              className={`text-sm font-medium ${active(pathname, link.href) ? "text-navy" : "text-mute hover:text-navy"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:gap-5">
          <div className="hidden items-center gap-1 text-xs font-semibold tracking-wide sm:flex" aria-label={ui.language[locale]}>
            <Link
              href={locale === "pt" ? pathname : other}
              hrefLang="pt-BR"
              className={locale === "pt" ? "text-navy" : "text-mute hover:text-navy"}
              aria-current={locale === "pt" ? "true" : undefined}
            >
              PT
            </Link>
            <span className="text-line" aria-hidden>
              /
            </span>
            <Link
              href={locale === "en" ? pathname : other}
              hrefLang="en"
              className={locale === "en" ? "text-navy" : "text-mute hover:text-navy"}
              aria-current={locale === "en" ? "true" : undefined}
            >
              EN
            </Link>
          </div>
          <Link
            href={contact}
            className="inline-flex items-center whitespace-nowrap rounded-sm bg-navy px-3.5 py-2 text-[13px] font-semibold text-paper hover:bg-navy-mid sm:px-4"
          >
            {ui.cta[locale]}
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center text-navy lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? ui.close[locale] : ui.menu[locale]}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            <span className="sr-only">{open ? ui.close[locale] : ui.menu[locale]}</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.8" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.8" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id={menuId}
          className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-[#0B1B32] lg:hidden"
          aria-label={locale === "pt" ? "Menu móvel" : "Mobile menu"}
        >
          <div className="flex flex-col px-6 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-white/15 py-4 font-serif text-2xl text-paper"
                aria-current={active(pathname, link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Link href={contact} className="border-b border-white/15 py-4 font-serif text-2xl text-paper">
              {locale === "pt" ? "Contato" : "Contact"}
            </Link>
            <div className="mt-8 flex gap-4 text-sm font-semibold">
              <Link href={locale === "pt" ? pathname : other} hrefLang="pt-BR" className={locale === "pt" ? "text-paper" : "text-mist"}>
                Português
              </Link>
              <Link href={locale === "en" ? pathname : other} hrefLang="en" className={locale === "en" ? "text-paper" : "text-mist"}>
                English
              </Link>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
