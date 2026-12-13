# IRIDIA Consulting

Bilingual site for [IRIDIA Consulting](https://www.iridiaconsulting.com.br): regulatory consulting for complex operations in highly regulated environments in Brazil. Portuguese is the default language. English lives under `/en`.

Built with Next.js (App Router), TypeScript and Tailwind CSS, for deployment on Vercel.

## Domains

Canonical host: `https://www.iridiaconsulting.com.br`.

In the Vercel project, attach both:

- `www.iridiaconsulting.com.br` (primary)
- `iridiaconsulting.com.br` (redirect to `www`)

Metadata, sitemap, Open Graph and JSON-LD all use the `www` origin. The `CNAME` file records that hostname; Vercel does not read it. Point DNS at Vercel and retire the previous GitHub Pages setup if it is still serving the domain.

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
npm start
```

## Contact form

`POST /api/contact` validates the body with Zod, rejects a filled honeypot field, and returns a real HTTP error when mail cannot be sent. It never reports success if delivery failed.

Set **one** delivery path in the Vercel project (Production, and Preview if you want the form to work there).

### Resend (preferred when `RESEND_API_KEY` is set)

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend, for example `IRIDIA Consulting <business@iridiaconsulting.com.br>` |
| `CONTACT_TO_EMAIL` | Inbox. Defaults to `business@iridiaconsulting.com.br` |

If `RESEND_API_KEY` is present and `CONTACT_FROM_EMAIL` is missing, the route responds `503` with `not_configured`.

### SMTP (used only when `RESEND_API_KEY` is empty)

| Variable | Purpose |
| --- | --- |
| `SMTP_HOST` | SMTP server |
| `SMTP_PORT` | Port. Defaults to `587` |
| `SMTP_SECURE` | `true` for implicit TLS. Port `465` is treated as secure |
| `SMTP_USER` / `SMTP_PASS` | Auth, when the server requires it |
| `SMTP_FROM` | From address. Required whenever `SMTP_HOST` is set |
| `CONTACT_TO_EMAIL` | Inbox. Same default as above |

If neither Resend nor SMTP is configured, the form shows an error and asks the visitor to write to `business@iridiaconsulting.com.br`.

Copy `.env.example` to `.env.local` for local delivery tests. Do not commit secrets.

The WhatsApp link is `https://wa.me/551134284267`, set in `src/lib/site.ts` (`site.whatsapp`).

## Insights

Articles are MDX files:

- `content/insights/pt/<slug>.mdx`
- `content/insights/en/<slug>.mdx`

Use the same slug in both languages so the language switch and `hreflang` stay paired. Frontmatter:

```yaml
title: ""
description: ""
date: YYYY-MM-DD
category: ""
```

Replace the four starter notes by editing or swapping those files. There is no Ghost integration and no link to `insights.iridiaconsulting.com.br`.

## Routes

| Portuguese | English |
| --- | --- |
| `/` | `/en` |
| `/servicos` | `/en/services` |
| `/servicos/avsec-controle-qualidade` | `/en/services/avsec-quality-control` |
| `/servicos/projetos-infraestrutura-aeroportuaria` | `/en/services/airport-projects-infrastructure` |
| `/servicos/alfandegamento-recintos-courier` | `/en/services/bonded-premises-courier` |
| `/servicos/assuntos-regulatorios-aviacao-civil` | `/en/services/civil-aviation-regulatory-affairs` |
| `/setores` | `/en/sectors` |
| `/insights`, `/insights/[slug]` | `/en/insights`, `/en/insights/[slug]` |
| `/sobre` | `/en/about` |
| `/contato` | `/en/contact` |
| `/privacidade` | `/en/privacy` |
| `/termos` | `/en/terms` |

The firm is positioned as integrated regulatory advisory for complex operations in Brazil. The four equal practices are aeronautical operations and AVSEC, regulated infrastructure, bonding and cross-border, and institutional regulatory affairs.

`/amigo-secreto` still serves the existing family page, with `noindex`. It is outside the consulting navigation.
