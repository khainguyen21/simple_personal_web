// Types and helpers for the journal. The sentences themselves are in journal.ts.

export type JournalPhoto = {
  /** Path under public/, e.g. "/photos/2027-01.jpg" */
  src: string;
  /** Describe the photo for screen readers. */
  alt: string;
  /** Where it was taken. */
  place?: string;
};

export type JournalEntry = {
  /** "YYYY-MM" */
  month: string;
  note: string;
  photo?: JournalPhoto;
  /** Shows on your computer only, not on the live site. The file itself is still public on GitHub. */
  draft?: boolean;
};

export const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export type JournalYear = {
  year: number;
  /** Always 12 slots, January first; true where that month has an entry. */
  written: boolean[];
  /** Newest month first. */
  entries: JournalEntry[];
};

/** Groups entries by year, newest first. With a limit, only the newest entries are listed. */
export function groupByYear(all: JournalEntry[], limit = Infinity): JournalYear[] {
  const years = new Map<number, JournalYear>();
  const newestFirst = [...all].sort((a, b) => b.month.localeCompare(a.month));
  newestFirst.forEach((entry, i) => {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(entry.month)) {
      throw new Error(`Journal: "${entry.month}" should look like "2027-01".`);
    }
    const [year, month] = entry.month.split("-").map(Number);
    if (!years.has(year)) years.set(year, { year, written: Array(12).fill(false), entries: [] });
    const group = years.get(year)!;
    if (group.written[month - 1]) throw new Error(`Journal: "${entry.month}" is listed twice.`);
    group.written[month - 1] = true;
    if (i < limit) group.entries.push(entry);
  });
  return [...years.values()].filter((y) => y.entries.length > 0);
}

/** "Oct" from "2026-10". */
export const monthName = (month: string) => MONTHS[Number(month.slice(5)) - 1];
