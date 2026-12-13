import { readFile } from "node:fs/promises";
import path from "node:path";

export async function GET() {
  const html = await readFile(path.join(process.cwd(), "content", "legacy", "amigo-secreto.html"), "utf8");
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
