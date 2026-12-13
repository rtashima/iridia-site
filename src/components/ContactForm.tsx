"use client";

import Link from "next/link";
import { useState } from "react";
import { contactSchema, validationFields, type FieldKey } from "@/lib/contact-schema";
import { formCopy, topics } from "@/lib/dictionary";
import { paths } from "@/lib/routes";
import type { Locale } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "mt-2 w-full border border-line bg-white px-3 py-3 text-sm text-ink outline-none focus:border-navy";

export function ContactForm({ locale }: { locale: Locale }) {
  const [status, setStatus] = useState<Status>("idle");
  const [banner, setBanner] = useState("");
  const [fields, setFields] = useState<Partial<Record<FieldKey, string>>>({});

  function messageFor(code: "required" | "invalid" | "short" | "long" | undefined) {
    if (!code) return undefined;
    return formCopy.errors[code][locale];
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      organization: String(data.get("organization") || ""),
      phone: String(data.get("phone") || ""),
      topic: String(data.get("topic") || ""),
      message: String(data.get("message") || ""),
      consent: data.get("consent") === "on",
      company_website: String(data.get("company_website") || ""),
      locale,
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const codes = validationFields(parsed.error);
      const next: Partial<Record<FieldKey, string>> = {};
      (Object.keys(codes) as FieldKey[]).forEach((key) => {
        next[key] = messageFor(codes[key]);
      });
      setFields(next);
      setBanner(formCopy.errors.summary[locale]);
      setStatus("error");
      return;
    }

    setStatus("sending");
    setBanner("");
    setFields({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        fields?: Partial<Record<FieldKey, "required" | "invalid" | "short" | "long">>;
      } | null;
      if (response.ok && body?.ok) {
        setStatus("success");
        form.reset();
        return;
      }
      const code = body?.code;
      if (code === "validation" && body?.fields) {
        const next: Partial<Record<FieldKey, string>> = {};
        (Object.keys(body.fields) as FieldKey[]).forEach((key) => {
          next[key] = messageFor(body.fields?.[key]);
        });
        setFields(next);
        setBanner(formCopy.errors.summary[locale]);
      } else if (code === "not_configured") setBanner(formCopy.errors.unavailable[locale]);
      else if (code === "delivery_failed") setBanner(formCopy.errors.delivery[locale]);
      else if (response.status === 429) {
        setBanner(
          locale === "pt"
            ? "Muitas tentativas seguidas. Aguarde alguns minutos ou escreva para business@iridiaconsulting.com.br."
            : "Too many attempts in a row. Wait a few minutes or write to business@iridiaconsulting.com.br.",
        );
      } else setBanner(formCopy.errors.rejected[locale]);
      setStatus("error");
    } catch {
      setBanner(formCopy.errors.network[locale]);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-line bg-white p-8" role="status">
        <h2 className="font-serif text-3xl font-medium text-navy">{formCopy.successTitle[locale]}</h2>
        <p className="mt-4 text-sm leading-relaxed text-mute">{formCopy.successBody[locale]}</p>
        <button type="button" className="mt-6 text-sm font-semibold text-royal" onClick={() => setStatus("idle")}>
          {formCopy.another[locale]}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border border-line bg-white p-6 sm:p-8">
      {banner ? (
        <p role="alert" className="mb-6 border border-line bg-paper px-4 py-3 text-sm text-navy">
          {banner}
        </p>
      ) : null}

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          {formCopy.honeypot[locale]}
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={formCopy.name[locale]} error={fields.name} htmlFor="name">
          <input id="name" name="name" autoComplete="name" required maxLength={120} className={inputClass} />
        </Field>
        <Field label={formCopy.email[locale]} error={fields.email} htmlFor="email">
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={160} className={inputClass} />
        </Field>
        <Field label={formCopy.organization[locale]} error={fields.organization} htmlFor="organization">
          <input id="organization" name="organization" autoComplete="organization" maxLength={160} className={inputClass} />
        </Field>
        <Field label={formCopy.phone[locale]} error={fields.phone} htmlFor="phone">
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className={inputClass} />
        </Field>
      </div>

      <div className="mt-5">
        <Field label={formCopy.topic[locale]} error={fields.topic} htmlFor="topic">
          <select id="topic" name="topic" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              {formCopy.topicPlaceholder[locale]}
            </option>
            {topics.map((topic) => (
              <option key={topic.id} value={topic.id}>
                {topic.label[locale]}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label={formCopy.message[locale]} error={fields.message} htmlFor="message">
          <textarea id="message" name="message" required minLength={20} maxLength={5000} rows={6} className={inputClass} />
        </Field>
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink">
          <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-navy" required />
          <span>
            {formCopy.consent[locale]}{" "}
            <Link href={paths.privacy[locale]} className="font-semibold text-royal underline decoration-royal/30 underline-offset-4">
              {locale === "pt" ? "Política de Privacidade" : "Privacy Policy"}
            </Link>
            .
          </span>
        </label>
        {fields.consent ? <p className="mt-2 text-sm text-royal">{fields.consent}</p> : null}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex items-center justify-center whitespace-nowrap rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-paper hover:bg-navy-mid disabled:opacity-60"
      >
        {status === "sending" ? formCopy.sending[locale] : formCopy.submit[locale]}
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-navy">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-sm text-royal" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
