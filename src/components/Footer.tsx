import Link from "next/link";
import { Logo } from "@/components/Logo";
import { footer, home, nav } from "@/lib/dictionary";
import { paths, servicePath } from "@/lib/routes";
import { services } from "@/lib/services-content";
import { site, type Locale } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="bg-obsidian text-white">
      <div className="mx-auto grid w-full max-w-page gap-14 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-20">
        <div className="lg:col-span-5">
          <Logo tone="reverse" className="h-9 w-auto" />
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-white/65">{footer.blurb[locale]}</p>
          <p className="mt-6 text-sm text-white/80">{home.presence[locale]}</p>
          <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">{home.languagesLabel[locale]}</p>
          <p className="mt-2 text-sm text-white/80">{home.languages[locale]}</p>
        </div>
        <div className="lg:col-span-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">{footer.practice[locale]}</p>
          <ul className="mt-5 space-y-3">
            {services.map((service) => (
              <li key={service.id}>
                <Link href={servicePath(service.id, locale)} className="text-sm text-white/80 hover:text-white">
                  {service.title[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">{footer.firm[locale]}</p>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.key}>
                <Link href={paths[item.key][locale]} className="text-white/80 hover:text-white">
                  {item.label[locale]}
                </Link>
              </li>
            ))}
            <li>
              <Link href={paths.contact[locale]} className="text-white/80 hover:text-white">
                {locale === "pt" ? "Contato" : "Contact"}
              </Link>
            </li>
          </ul>
          <ul className="mt-8 space-y-2 text-sm">
            <li>
              <a className="text-white hover:text-iris" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="text-white hover:text-iris" href={site.whatsapp}>
                WhatsApp
              </a>
            </li>
            <li>
              <a className="text-white hover:text-iris" href={site.linkedin}>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-page flex-col gap-3 px-5 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>© 2026 IRIDIA Consulting. {footer.rights[locale]}</p>
          <p className="flex gap-6">
            <Link href={paths.privacy[locale]} className="hover:text-white">
              {footer.privacy[locale]}
            </Link>
            <Link href={paths.terms[locale]} className="hover:text-white">
              {footer.terms[locale]}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
