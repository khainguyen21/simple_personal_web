// The journal: one sentence for every month, with a photo if you have one.
//
// To add a month, add a line to `entries` below. Order doesn't matter and gaps are fine.
//
//   { month: "2027-01", note: "What happened, or what you learned." },
//
// With a photo: export a JPG (about 2000px on the long side), save it as
// public/photos/2027-01.jpg, then add
//
//   photo: { src: "/photos/2027-01.jpg", alt: "What the photo shows", place: "San Jose" }

// Only import this file from server components (no "use client"), or the drafts get sent to visitors' browsers.
// Helpers that client components need are in months.ts.

import type { JournalEntry } from "./months";

// Starter sentences, taken from the resume and this repo. Rewrite them in your own words.
const entries: JournalEntry[] = [
  { month: "2026-12", note: "Got into the SETI Institute’s community college internship program.", draft: true },
  { month: "2026-11", note: "Rebuilt this website in Next.js." },
  { month: "2026-09", note: "Became vice president of the EVC CS Club." },
  { month: "2025-09", note: "Started tutoring Java, one student at a time." },
  { month: "2025-01", note: "Started helping data science students with Python and NumPy." },
  { month: "2024-01", note: "Started at Evergreen Valley College and led a team building a robot tank." },
];

export const journal = entries.filter((e) => !e.draft || process.env.NODE_ENV !== "production");
