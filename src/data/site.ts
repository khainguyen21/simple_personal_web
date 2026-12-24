// Everything a visitor reads on the home page lives here.
// Facts come from the resume in public/ — keep the two in sync.

export type Preview = {
  /** Shown in the hover card. */
  title: string;
  description: string;
  /** Optional screenshot in public/previews/, e.g. "/previews/evc.jpg" (2:1 works best). */
  image?: string;
};

/** One row of the Work or Projects timeline. */
export type Entry = {
  /** Left column: a year, a range like "2025 – now", or "Live". */
  when: string;
  /** Job title, shown before the place ("Vice President, EVC CS Club"). Leave out for projects. */
  role?: string;
  /** The linked name: where you worked, or the project. */
  name: string;
  href?: string;
  /** Shown after the name in muted text, e.g. the hackathon. */
  context?: string;
  /** One line about what you did. */
  note: string;
  /** Tools, for projects. */
  stack?: string[];
};

export const profile = {
  name: "Hong Khai Nguyen",
  school: {
    label: "Evergreen Valley College",
    href: "https://www.evc.edu/",
    preview: {
      title: "Evergreen Valley College",
      description: "Community college in San José, where I’m earning an A.S. for Transfer in Computer Science.",
      image: "/previews/evc.jpg",
    },
  },
  study: "Computer Science",
  description:
    "Computer science student in San Jose looking for a backend software engineering internship.",
};

// Newest first. Dates and details come from the resume.
export const work: Entry[] = [
  {
    when: "2026 – now",
    role: "Vice President",
    name: "EVC CS Club",
    href: "https://www.instagram.com/evccsc/",
    note: "Co-planning this year’s meetings, from Python basics to LeetCode and AI.",
  },
  {
    when: "2025 – now",
    role: "Java Programming Tutor",
    name: "Evergreen Valley College",
    href: "https://www.evc.edu/",
    note: "One-on-one Java help for beginners, about 8 hours a week.",
  },
  {
    when: "2025",
    role: "Data Science Embedded Tutor",
    name: "Evergreen Valley College",
    href: "https://www.evc.edu/",
    note: "Python and NumPy, from data cleaning to regression and classification.",
  },
  {
    when: "2024",
    role: "Project Manager",
    name: "EVC CS Club",
    href: "https://www.instagram.com/evccsc/",
    note: "Led four people building a Raspberry Pi robot tank in eight weeks.",
  },
];

export const projects: Entry[] = [
  {
    when: "Live",
    name: "EVC Tutor Schedule",
    href: "https://evctutoring.com/",
    note: "Students search by course to see which tutors are free right now.",
    stack: ["Next.js", "TypeScript", "Supabase", "Prisma"],
  },
  {
    when: "2026",
    name: "OnTrack",
    href: "https://plume.hackmit.org/project/bkosr-lsgra-ltfcy-ekkrm",
    context: "HackMIT",
    note: "Phone app for a wearable that detects Parkinson’s freezing of gait.",
    stack: ["React Native", "TypeScript"],
  },
  {
    when: "2026",
    name: "RoboJab",
    href: "https://devpost.com/software/robo-jab",
    context: "2nd place, UC Berkeley AI Hackathon",
    note: "Turned phone video into a control policy for a humanoid robot.",
    stack: ["Unitree G1"],
  },
  {
    when: "2025",
    name: "Learnr",
    href: "https://devpost.com/software/learnr-x8bpqd",
    context: "Cal Hacks 12.0",
    note: "An AI tutor. I built the voice feature: hear a lecture, interrupt to ask questions.",
  },
];

// Order chosen by Khai: Resume, LinkedIn, X, Email, GitHub.
export const links = [
  { label: "Resume", href: "/hong-khai-nguyen-resume.pdf" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/khainguyen21/" },
  { label: "X", href: "https://x.com/khainguyen21k" },
  { label: "Email", href: "mailto:khainguyen2004@gmail.com" },
  { label: "GitHub", href: "https://github.com/khainguyen21" },
];
