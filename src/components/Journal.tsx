"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MonthSquares } from "@/components/MonthSquares";
import { monthName, type JournalEntry, type JournalYear } from "@/data/months";

type WithPhoto = JournalEntry & { photo: NonNullable<JournalEntry["photo"]> };
const hasPhoto = (e: JournalEntry): e is WithPhoto => e.photo !== undefined;

const caption = (e: WithPhoto) =>
  `${monthName(e.month)} ${e.month.slice(0, 4)}${e.photo.place ? `, ${e.photo.place}` : ""}`;

/** Every year with its months. Click a photo to view it large; arrow keys step through them. */
export function Journal({ years }: { years: JournalYear[] }) {
  const photos = useMemo(() => years.flatMap((y) => y.entries.filter(hasPhoto)), [years]);
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const close = useCallback(() => {
    setIndex(null);
    opener.current?.focus();
  }, []);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? i : Math.min(photos.length - 1, i + 1)));
      if (e.key === "ArrowLeft") setIndex((i) => (i === null ? i : Math.max(0, i - 1)));
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [index, photos.length, close]);

  const open = index === null ? null : photos[index];

  return (
    <>
      {years.map(({ year, written, entries }) => (
        <section key={year} aria-labelledby={`y${year}`}>
          <header className="row year-head">
            <h2 id={`y${year}`}>{year}</h2>
            <MonthSquares written={written} />
          </header>
          <ol>
            {entries.map((entry) => (
              <li key={entry.month} className="row">
                <span className="when">{monthName(entry.month)}</span>
                <div>
                  <p>{entry.note}</p>
                  {hasPhoto(entry) && (
                    <button
                      type="button"
                      className="photo"
                      onClick={(e) => {
                        opener.current = e.currentTarget;
                        setIndex(photos.indexOf(entry));
                      }}
                      aria-label={`View larger: ${entry.photo.alt}`}
                    >
                      <Image src={entry.photo.src} alt="" fill sizes="(min-width: 640px) 460px, 75vw" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={caption(open)} onClick={close}>
          <figure onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-img">
              <Image src={open.photo.src} alt={open.photo.alt} fill sizes="90vw" loading="eager" />
            </div>
            <figcaption>
              <span>{caption(open)}</span>
              <button type="button" onClick={close} autoFocus>
                Close
              </button>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
