/** Dates are "YYYY" or "YYYY-MM". Leave `to` out for something still going on. */
export type Dates = { from: string; to?: string };

/**
 * The short label in the left column.
 *   { from: "2026-09" }                 -> "2026 – now"
 *   { from: "2025-01", to: "2025-05" }  -> "2025"
 *   { from: "2024-09", to: "2026-05" }  -> "2024 – 2026"
 */
export function yearLabel({ from, to }: Dates): string {
  const start = from.slice(0, 4);
  if (!to) return `${start} – now`;
  const end = to.slice(0, 4);
  return start === end ? start : `${start} – ${end}`;
}
