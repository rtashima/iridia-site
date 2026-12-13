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
      <body className="bg-ivory font-sans text-ink antialiased">
        <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-6 py-20">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#1E4D7B]">IRIDIA Consulting</p>
          <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#0B1B32]">Esta página não existe.</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C6670]">
            O endereço não corresponde a uma página da IRIDIA. This address does not match a page on the site.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="inline-flex whitespace-nowrap rounded-sm bg-[#0B1B32] px-5 py-3 text-sm font-semibold text-[#F6F3EE]">
              Início
            </Link>
            <Link href="/en" className="inline-flex whitespace-nowrap rounded-sm border border-[#0B1B32] px-5 py-3 text-sm font-semibold text-[#0B1B32]">
              English home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
