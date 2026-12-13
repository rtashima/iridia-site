import { home, pages } from "@/lib/dictionary";
import { site, type Locale } from "@/lib/site";

export function JsonLd({ locale }: { locale: Locale }) {
  const role = pages.about.role[locale];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/brand/logo.svg`,
        email: site.email,
        telephone: "+55-11-3428-4267",
        founder: {
          "@type": "Person",
          name: pages.about.name,
          jobTitle: role,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "São Paulo",
          addressRegion: "SP",
          addressCountry: "BR",
        },
        areaServed: { "@type": "Country", name: "Brazil" },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#service`,
        name: site.name,
        url: site.url,
        image: `${site.url}/images/rafaela-tashima.jpg`,
        description: home.description[locale],
        email: site.email,
        telephone: "+55-11-3428-4267",
        areaServed: "BR",
        parentOrganization: { "@id": `${site.url}/#organization` },
        address: {
          "@type": "PostalAddress",
          addressLocality: "São Paulo",
          addressRegion: "SP",
          addressCountry: "BR",
        },
        knowsLanguage: ["pt-BR", "en"],
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
