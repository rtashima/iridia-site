import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactSchema, validationFields } from "@/lib/contact-schema";
import { topicLabel } from "@/lib/dictionary";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((stamp) => now - stamp < windowMs);
  if (recent.length >= 5) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) {
    return NextResponse.json({ ok: false, code: "rate_limited" }, { status: 429 });
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ ok: false, code: "unsupported" }, { status: 415 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: "invalid_json" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, code: "validation", fields: validationFields(parsed.error) },
      { status: 400 },
    );
  }

  if (parsed.data.company_website.trim() !== "") {
    return NextResponse.json({ ok: false, code: "rejected" }, { status: 400 });
  }

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const subjectLabel = topicLabel(parsed.data.topic, "pt");
  const subject = `[IRIDIA] ${subjectLabel} — ${parsed.data.name}`;
  const text = [
    `Nome: ${parsed.data.name}`,
    `E-mail: ${parsed.data.email}`,
    `Organização: ${parsed.data.organization || "—"}`,
    `Telefone: ${parsed.data.phone || "—"}`,
    `Assunto: ${subjectLabel}`,
    `Idioma do formulário: ${parsed.data.locale}`,
    "",
    parsed.data.message,
  ].join("\n");

  try {
    if (process.env.RESEND_API_KEY) {
      const from = process.env.CONTACT_FROM_EMAIL;
      if (!from) {
        console.error("RESEND_API_KEY is set but CONTACT_FROM_EMAIL is missing.");
        return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });
      }
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: parsed.data.email,
          subject,
          text,
        }),
      });
      if (!response.ok) {
        const detail = await response.text();
        console.error("Resend delivery failed", response.status, detail.slice(0, 400));
        return NextResponse.json({ ok: false, code: "delivery_failed" }, { status: 502 });
      }
      return NextResponse.json({ ok: true });
    }

    if (process.env.SMTP_HOST) {
      const from = process.env.SMTP_FROM;
      if (!from) {
        console.error("SMTP_HOST is set but SMTP_FROM is missing.");
        return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });
      }
      const port = Number(process.env.SMTP_PORT || 587);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: process.env.SMTP_SECURE === "true" || port === 465,
        auth:
          process.env.SMTP_USER && process.env.SMTP_PASS
            ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
            : undefined,
      });
      await transporter.sendMail({
        from,
        to,
        replyTo: parsed.data.email,
        subject,
        text,
      });
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });
  } catch (error) {
    console.error("Contact delivery failed", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ ok: false, code: "delivery_failed" }, { status: 502 });
  }
}
