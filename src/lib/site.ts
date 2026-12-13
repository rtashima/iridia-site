export const site = {
  name: "IRIDIA Consulting",
  url: "https://www.iridiaconsulting.com.br",
  email: "business@iridiaconsulting.com.br",
  phoneDisplay: "+55 11 3428-4267",
  phoneTel: "+551134284267",
  whatsapp: "https://wa.me/551134284267",
  linkedin: "https://www.linkedin.com/company/iridiaconsulting",
  locations: ["São Paulo", "Guarulhos"] as const,
} as const;

export type Locale = "pt" | "en";

export const locales: Locale[] = ["pt", "en"];

export function htmlLang(locale: Locale) {
  return locale === "pt" ? "pt-BR" : "en";
}
