import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import type { Locale } from "@/lib/site";

const frontmatter = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  category: z.string().min(1),
});

export type Insight = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  body: string;
};

function directory(locale: Locale) {
  return path.join(process.cwd(), "content", "insights", locale);
}

export function getInsights(locale: Locale): Insight[] {
  const dir = directory(locale);
  const files = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const parsed = matter(raw);
      const meta = frontmatter.parse(parsed.data);
      return {
        slug: file.replace(/\.mdx?$/, ""),
        ...meta,
        body: parsed.content.trim(),
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getInsight(locale: Locale, slug: string): Insight | null {
  return getInsights(locale).find((item) => item.slug === slug) ?? null;
}

export function insightExists(locale: Locale, slug: string) {
  return getInsight(locale, slug) !== null;
}

export function readingMinutes(body: string) {
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
