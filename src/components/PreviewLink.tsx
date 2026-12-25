import Image from "next/image";
import Link from "next/link";
import { hostOf } from "@/data/hostOf";
import type { Preview } from "@/data/site";

/**
 * An underlined link that shows a small card about where it goes on hover or keyboard focus.
 * The card sits to the right of the column, so the link needs a positioned parent whose
 * right edge is the column's (see "Link previews" in globals.css).
 */
export function PreviewLink({
  href,
  preview,
  children,
}: {
  href: string;
  preview?: Preview;
  children: React.ReactNode;
}) {
  // "/journal" is a page on this site; "/resume.pdf" is a file, which opens like an outside link.
  const isPage = href.startsWith("/") && !href.includes(".");
  const newTab = !isPage && !href.startsWith("mailto:");
  return (
    <span className="preview">
      {isPage ? (
        <Link className="inline-link" href={href}>
          {children}
        </Link>
      ) : (
        <a className="inline-link" href={href} {...(newTab ? { target: "_blank", rel: "noopener" } : {})}>
          {children}
        </a>
      )}
      {preview && (
        <span className="preview-card" aria-hidden="true">
          {preview.image ? (
            <span className="preview-shot">
              <Image src={preview.image} alt="" fill sizes="280px" />
            </span>
          ) : null}
          <span className="preview-body">
            <span className="preview-host">{hostOf(href)}</span>
            <span className="preview-title">{preview.title}</span>
            <span className="preview-desc">{preview.description}</span>
          </span>
        </span>
      )}
    </span>
  );
}
