/**
 * The small grey label at the top of a link's hover card.
 *   "https://www.evc.edu/"          -> "evc.edu"
 *   "mailto:me@example.com"         -> "me@example.com"
 *   "/hong-khai-nguyen-resume.pdf"  -> "PDF"
 *   "/journal"                      -> "/journal"
 */
export function hostOf(href: string): string {
  try {
    const url = new URL(href);
    if (url.protocol === "mailto:") return url.pathname;
    return url.hostname.replace(/^www\./, "");
  } catch {
    // Paths on this site, like "/journal", aren't full URLs, so they end up here.
    if (href.endsWith(".pdf")) return "PDF";
    return href;
  }
}
