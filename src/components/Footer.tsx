import Link from "next/link";
import { Logo } from "@/components/Logo";
import { footer, nav } from "@/lib/dictionary";
import { paths, servicePath } from "@/lib/routes";
import { services } from "@/lib/services-content";
import { site, type Locale } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  const year = 2026;
  return (
    <footer className="dark-surface bg-navy text-paper">
      <div className="mx-auto grid w-full max-w-page gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:px-10 lg:py-16">
        <div className="lg:col-span-5">
          <Logo tone="reverse" className="h-9 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">{footer.blurb[locale]}</p>
          <p className="mt-6 text-sm text-mist">
            {site.locations.join(" · ")}
          </p>
        </div>
        <div className="lg:col-span-3">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-mist">{footer.practice[locale]}</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((service) => (
              <li key={service.id}>
                <Link href={servicePath(service.id, locale)} className="text-paper/90 hover:text-white">
                  {service.title[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-mist">{footer.firm[locale]}</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.key}>
                <Link href={paths[item.key][locale]} className="text-paper/90 hover:text-white">
                  {item.label[locale]}
                </Link>
              </li>
            ))}
            <li>
              <Link href={paths.contact[locale]} className="text-paper/90 hover:text-white">
                {locale === "pt" ? "Contato" : "Contact"}
              </Link>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-mist">
            {locale === "pt" ? "Contato" : "Contact"}
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a className="break-all text-paper/90 hover:text-white" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="text-paper/90 hover:text-white" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a className="text-paper/90 hover:text-white" href={site.whatsapp}>
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-page flex-col gap-3 px-5 py-5 text-xs text-mist sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>
            © {year} IRIDIA Consulting. {footer.rights[locale]}
          </p>
          <p className="flex gap-5">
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
