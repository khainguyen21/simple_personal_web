import type { Metadata } from "next";
import Link from "next/link";
import { Journal } from "@/components/Journal";
import { journal } from "@/data/journal";
import { groupByYear } from "@/data/months";

export const metadata: Metadata = {
  title: "Journal",
  description: "One sentence for every month, sometimes with a photo.",
};

export default function JournalPage() {
  return (
    <div className="page">
      <Link href="/" className="back">
        Back to home
      </Link>
      <main id="main">
        <h1>Journal</h1>
        <p className="muted">One sentence for every month, sometimes with a photo.</p>
        <Journal years={groupByYear(journal)} />
      </main>
    </div>
  );
}
