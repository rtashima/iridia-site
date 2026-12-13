"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { ui } from "@/lib/dictionary";
import { translatePath } from "@/lib/routes";
import type { Locale } from "@/lib/site";

const STORAGE_KEY = "iridia-lang-banner";
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function mismatch(locale: Locale) {
  try {
    if (window.localStorage.getItem(STORAGE_KEY) === "1") return false;
  } catch {
    return false;
  }
  const language = (navigator.language || "").toLowerCase();
  if (locale === "pt" && language.startsWith("en")) return true;
  if (locale === "en" && language.startsWith("pt")) return true;
  return false;
}

export function LanguageBanner({ locale }: { locale: Locale }) {
  const pathname = usePathname() || "/";
  const visible = useSyncExternalStore(subscribe, () => mismatch(locale), () => false);
  const copy = ui.banner[locale];
  if (!visible) return null;

  function dismiss() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* preference simply will not persist */
    }
    emit();
  }

  return (
    <div className="fixed inset-x-0 top-[4.75rem] z-40 border-b border-white/10 bg-obsidian/95 text-white">
      <div className="mx-auto flex w-full max-w-page flex-col gap-2 px-5 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p className="text-white/70">{copy.text}</p>
        <div className="flex gap-5">
          <Link href={translatePath(pathname)} className="font-medium text-white">
            {copy.go}
          </Link>
          <button type="button" onClick={dismiss} className="text-white/50 hover:text-white">
            {copy.stay}
          </button>
        </div>
      </div>
    </div>
  );
}
