import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/SiteShell";
import { home } from "@/lib/dictionary";
import { fontClassName } from "@/lib/fonts";
import { layoutMetadata } from "@/lib/seo";
import "@/app/globals.css";

export const viewport: Viewport = {
  themeColor: "#0A0D12",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  ...layoutMetadata,
  title: {
    default: home.title.pt,
    template: "%s · IRIDIA Consulting",
  },
  description: home.description.pt,
};

export default function PortugueseLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={fontClassName}>
      <body className="bg-white font-sans text-ink antialiased">
        <SiteShell locale="pt">{children}</SiteShell>
      </body>
    </html>
  );
}
