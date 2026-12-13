import { z } from "zod";

export const topicIds = [
  "avsec",
  "customs",
  "sanitary",
  "representation",
  "corporate",
  "other",
] as const;

export type TopicId = (typeof topicIds)[number];

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  organization: z.string().trim().max(160).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  topic: z.enum(topicIds),
  message: z.string().trim().min(20).max(5000),
  consent: z.literal(true),
  company_website: z.string().optional().default(""),
  locale: z.enum(["pt", "en"]).optional().default("pt"),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export type FieldKey = "name" | "email" | "organization" | "phone" | "topic" | "message" | "consent";

export function validationFields(error: z.ZodError): Partial<Record<FieldKey, "required" | "invalid" | "short" | "long">> {
  const fields: Partial<Record<FieldKey, "required" | "invalid" | "short" | "long">> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (key === "company_website" || key === "locale" || typeof key !== "string") continue;
    const field = key as FieldKey;
    if (fields[field]) continue;
    if (issue.code === "too_small") fields[field] = field === "message" ? "short" : "required";
    else if (issue.code === "too_big") fields[field] = "long";
    else fields[field] = "invalid";
  }
  return fields;
}
