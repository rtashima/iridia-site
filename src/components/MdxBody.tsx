import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import type { ReactNode } from "react";

function Anchor({ href = "", children }: { href?: string; children?: ReactNode }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className="text-royal underline decoration-royal/30 underline-offset-4">
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className="text-royal underline decoration-royal/30 underline-offset-4"
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function MdxBody({ source }: { source: string }) {
  return (
    <div className="prose prose-neutral max-w-none prose-headings:font-medium prose-headings:tracking-tight prose-p:leading-relaxed prose-li:leading-relaxed prose-a:text-royal">
      <MDXRemote
        source={source}
        options={{
          // Authored Markdown only. v6 blocks JS expressions unless this is turned off.
          blockJS: true,
          mdxOptions: { remarkPlugins: [remarkGfm] },
        }}
        components={{ a: Anchor }}
      />
    </div>
  );
}
