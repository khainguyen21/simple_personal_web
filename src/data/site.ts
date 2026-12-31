// Work, projects and links on the home page. The journal lives in journal.ts.
// Facts come from the resume in public/ — keep the two in sync.

import type { Dates } from "./dates";

export type Preview = {
  /** Shown in the hover card. */
  title: string;
  description: string;
  /** Optional screenshot in public/previews/, e.g. "/previews/evc.jpg" (2:1 works best). */
  image?: string;
};

const evcPreview: Preview = {
  title: "Evergreen Valley College",
  description: "Community college in San José, where I’m earning an A.S. for Transfer in Computer Science.",
  image: "/previews/evc.jpg",
};

const clubPreview: Preview = {
  title: "EVC CS Club",
  description: "Evergreen Valley College’s computer science club, on Instagram.",
};

/** One row of the Work or Projects timeline. */
export type Entry = {
  /** Left column. "live" is for something people use today. */
  when: Dates | "live";
  /** Job title, shown before the place ("Vice President, EVC CS Club"). Leave out for projects. */
  role?: string;
  /** The linked name: where you worked, or the project. */
  name: string;
  href?: string;
  /** The card that shows when you hover the link. */
  preview?: Preview;
  /** Shown after the name in muted text, e.g. the hackathon. */
  context?: string;
  /** One line: what you did at a job, or a few words on what a project is. */
  note: string;
  /**
   * Why you built it, for projects: one string per paragraph, two sentences or so each.
   * Shows in a card behind a "Why I built it" button; no reason, no button.
   */
  reason?: string[];
  /** Tools, for projects. */
  stack?: string[];
  /** Shows on your computer only, not on the live site. The file itself is still public on GitHub. */
  draft?: boolean;
};

export const profile = {
  name: "Hong Khai Nguyen",
  school: {
    label: "Evergreen Valley College",
    href: "https://www.evc.edu/",
    preview: evcPreview,
  },
  study: "Computer Science",
  description:
    "Computer science student in San Jose looking for a backend software engineering internship.",
};

// Newest first. Dates and details come from the resume.
const allWork: Entry[] = [
  {
    // Take "Incoming" off when it starts in January 2027. Not on the resume yet.
    when: { from: "2027-01", to: "2027-05" },
    role: "Incoming Data Science Intern",
    name: "SETI Institute",
    href: "https://www.seti.org/",
    preview: {
      title: "SETI Institute",
      description: "A nonprofit research institute that studies life in the universe.",
    },
    note: "Data science research in Python, January to May 2027.",
  },
  {
    // Not on the resume.
    when: { from: "2026-10", to: "2026-11" },
    role: "Participant",
    name: "Stanford Science Small Groups",
    note: "Weekly research training with a Stanford mentor.",
  },
  {
    // A role for one term. Add a new entry if there's another one in spring 2027.
    when: { from: "2026-09", to: "2026-12" },
    role: "Vice President",
    name: "EVC CS Club",
    href: "https://www.instagram.com/evccsc/",
    preview: clubPreview,
    note: "Co-planned the fall meetings, from Python basics to LeetCode and AI.",
  },
  {
    when: { from: "2025-09" },
    role: "Java Programming Tutor",
    name: "Evergreen Valley College",
    href: "https://www.evc.edu/",
    preview: evcPreview,
    note: "One-on-one Java help for beginners, about 8 hours a week.",
  },
  {
    when: { from: "2025-01", to: "2025-05" },
    role: "Data Science Embedded Tutor",
    name: "Evergreen Valley College",
    href: "https://www.evc.edu/",
    preview: evcPreview,
    note: "Python and NumPy, from data cleaning to regression and classification.",
  },
  {
    when: { from: "2024-01", to: "2024-05" },
    role: "Project Manager",
    name: "EVC CS Club",
    href: "https://www.instagram.com/evccsc/",
    preview: clubPreview,
    note: "Led four people building a Raspberry Pi robot tank in eight weeks.",
  },
  {
    // Not on the resume. It's here because the OnTrack story mentions this job.
    when: { from: "2023-09", to: "2026-08" },
    role: "Pharmacy Clerk",
    name: "Wellness Pharmacy",
    href: "https://www.wellnesspharmacylg.com/",
    preview: {
      title: "Wellness Pharmacy",
      description: "An independent neighborhood pharmacy in Campbell, California.",
    },
    note: "Handled prescriptions, fixed insurance claims and explained coverage to patients.",
  },
];

export const work = allWork.filter((e) => !e.draft || process.env.NODE_ENV !== "production");

export const projects: Entry[] = [
  {
    when: "live",
    name: "EVC Tutor Schedule",
    href: "https://evctutoring.com/",
    preview: {
      title: "EVC Tutor Schedule",
      description: "Search tutors by course and see who’s free right now. Used by 50+ students.",
      image: "/previews/evc-tutor-schedule.jpg",
    },
    note: "Find a free tutor on campus.",
    reason: [
      "I’m a tutor at Evergreen Valley College, my community college. Our schedule was a sheet of paper that my manager typed, printed and taped outside the tutoring room.",
      "Students had to walk there to see who was free. One spent 20 minutes searching campus before finding me.",
      "Nobody asked me to fix it, but I wanted to. I worked at night and on weekends to build a site where students can find a tutor online.",
      "My manager trusts paper, so I kept a print button. Each printout has a QR code to the site.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Prisma"],
  },
  {
    when: { from: "2026", to: "2026" },
    name: "gomdori",
    context: "Cal Hacks 13.0",
    note: "Helps you shop on Amazon for project parts.",
    stack: ["TypeScript", "React", "FastAPI", "Claude"],
  },
  {
    when: { from: "2026", to: "2026" },
    name: "OnTrack",
    href: "https://plume.hackmit.org/project/bkosr-lsgra-ltfcy-ekkrm",
    preview: {
      title: "OnTrack",
      description: "A leg sensor detects a freeze, and the phone app plays a steady beat.",
      image: "/previews/ontrack.jpg",
    },
    context: "HackMIT 2026",
    note: "Phone app for Parkinson’s freezing.",
    reason: [
      "I worked at a pharmacy for three years. One day, someone with Parkinson’s stopped in the middle of the floor and couldn’t move. It’s called freezing of gait.",
      "A steady beat, like a metronome, can help people start walking again. But during a freeze, they can’t turn one on.",
      "So at HackMIT 2026, my team made a beat that starts on its own. A leg sensor detects the freeze, and I built the phone app.",
      "I kept removing settings until one button was left: a giant STOP, easy to press with shaky hands.",
    ],
    stack: ["React Native", "TypeScript"],
  },
  {
    when: { from: "2026", to: "2026" },
    name: "RoboJab",
    href: "https://devpost.com/software/robo-jab",
    preview: {
      title: "RoboJab",
      description: "Four of us turned phone video into a control policy for a Unitree G1 robot.",
    },
    context: "2nd place, UC Berkeley AI Hackathon 2026",
    note: "Teaches a humanoid robot from phone video.",
    reason: [
      "I teamed up at random for the UC Berkeley AI Hackathon 2026.",
      "We talked through our ideas, then chose the track sponsored by Unitree, a robot maker. We rebuilt our project to fit it.",
      "The result turns phone video into a control policy (the rules a robot follows to move) for the Unitree G1 humanoid. I recorded and prepared the training videos.",
    ],
    stack: ["Unitree G1"],
  },
  {
    when: { from: "2025", to: "2025" },
    name: "Learnr",
    href: "https://devpost.com/software/learnr-x8bpqd",
    preview: {
      title: "Learnr",
      description: "It lectures out loud, takes your question, then picks up where it left off.",
    },
    context: "Cal Hacks 12.0",
    note: "AI tutor you can interrupt with questions.",
    reason: [
      "Tutoring showed me that students learn best when they can ask questions anytime. A tutor can’t always be there.",
      "So at Cal Hacks, my team built an AI tutor. I made the voice part: it lectures out loud, and you can interrupt with a question.",
      "At first, the lecture started over after every answer. I split it into numbered parts and saved a bookmark before each answer.",
      "In 20 tests, it returned to the right spot 19 times, up from 4.",
    ],
  },
];

// Order chosen by Khai: Resume, LinkedIn, X, Email, GitHub.
export const links: { label: string; href: string; preview: Preview }[] = [
  {
    label: "Resume",
    href: "/hong-khai-nguyen-resume.pdf",
    preview: {
      title: "My resume",
      description: "One page: education, projects, experience and skills.",
      // A picture of the PDF without its header (that has a phone number). Retake it when the resume changes.
      image: "/previews/resume.jpg",
    },
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/khainguyen21/",
    preview: { title: "Hong Khai Nguyen", description: "Connect with me on LinkedIn." },
  },
  {
    label: "X",
    href: "https://x.com/khainguyen21k",
    preview: { title: "@khainguyen21k", description: "My posts on X." },
  },
  {
    label: "Email",
    href: "mailto:khainguyen2004@gmail.com",
    preview: { title: "Email me", description: "Opens a new message in your email app." },
  },
  {
    label: "GitHub",
    href: "https://github.com/khainguyen21",
    preview: {
      title: "khainguyen21",
      description: "The code for my projects, including this website.",
      image: "/previews/github.jpg",
    },
  },
];

/** The "Read all of it" link above the recent months. */
export const journalPreview: Preview = {
  title: "Journal",
  description: "Every month I’ve written about, newest first.",
};
