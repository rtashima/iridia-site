import type { Metadata } from "next";
import Link from "next/link";
import { fontClassName } from "@/lib/fonts";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Página não encontrada · IRIDIA Consulting",
};

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={fontClassName}>
      <body className="bg-[#0A0D12] font-sans text-white antialiased">
        <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-6 py-20">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0092CA]">IRIDIA Consulting</p>
          <h1 className="mt-4 text-4xl font-medium tracking-[-0.03em] text-white">Esta página não existe.</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">
            O endereço não corresponde a uma página da IRIDIA. This address does not match a page on the site.
          </p>
          <div className="mt-8 flex flex-wrap gap-6 text-sm font-medium">
            <Link href="/" className="border-b border-white pb-0.5">
              Início
            </Link>
            <Link href="/en" className="border-b border-white/40 pb-0.5 text-white/80">
              English home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
