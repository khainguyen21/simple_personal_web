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

// Written simply, like a real journal. It doesn't have to be perfect English.
const entries: JournalEntry[] = [
  { month: "2026-12", note: "Got into the SETI internship!! and also added days off to the EVC tutor website." },
  { month: "2026-11", note: "Sent my applications to UC Berkeley, UCLA, UC San Diego, UC Irvine, UC Santa Barbara, UC Davis and San Jose State, fingers crossed! Also redesigned this website and the EVC tutor website." },
  { month: "2026-10", note: "Busy month, I built a shift planner, joined a Stanford science group, and made a shopping helper at Cal Hacks." },
  { month: "2026-09", note: "Went to HackMIT all the way in Boston!! didn’t win but I’m proud, and I was CS Club vice president this fall." },
  { month: "2026-08", note: "Added “Available now” so students can see who’s free." },
  { month: "2026-07", note: "Made AI read a picture of a schedule for the EVC tutor website." },
  { month: "2026-06", note: "2nd place at the Berkeley AI Hackathon, my first win!! our robot can jab." },
  { month: "2026-05", note: "Tried to make AI fill in the schedule for us." },
  { month: "2026-04", note: "Started rebuilding the EVC tutor website." },
  { month: "2025-10", note: "My first hackathon ever! we made an AI tutor, didn’t win but it was so fun." },
  { month: "2025-09", note: "Started tutoring Java, one student at a time, and learned Git from Amigoscode on YouTube." },
  { month: "2025-08", note: "Learned some SQL from Amigoscode on YouTube." },
  { month: "2025-07", note: "Learned Spring Boot, Maven and testing from Amigoscode on YouTube." },
  { month: "2025-06", note: "Started learning more Java from Amigoscode on YouTube." },
  { month: "2025-01", note: "Started helping data science students with Python." },
  { month: "2024-01", note: "Started at Evergreen Valley and led a team building a little robot tank." },
  { month: "2023-09", note: "Got a job at a pharmacy, so much insurance stuff to learn." },
  { month: "2023-05", note: "Finished my first year at NAIT." },
  { month: "2022-09", note: "Started computer engineering at NAIT." },
  { month: "2022-06", note: "Finished high school, with honors!" },
  { month: "2019-12", note: "Bought my first ever sneakers, Jordans!!" },
  { month: "2019-09", note: "Started high school at M. E. LaZerte." },
  { month: "2019-08", note: "Flew to Edmonton, Canada on the 20th. First time leaving Vietnam!" },
  { month: "2019-07", note: "Got to Ace (Quán Quân) in PUBG Mobile, on my iPhone since I had no PC!! Also hit the gym with my friend and hung out with all my friends." },
  { month: "2019-06", note: "Played so much PES on my phone." },
  { month: "2019-05", note: "Went to a soccer competition with my best friend and we got 1st place!! met a Vietnam pro player too. Also ate out with my classmates from grade 6 to 9." },
];

export const journal = entries.filter((e) => !e.draft || process.env.NODE_ENV !== "production");
