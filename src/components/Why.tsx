"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * A project's title line with a "Why I built it" button that shows the reason it was built.
 * A mouse can just hover. A tap, click or Enter pins the card open until it's
 * pressed again, Escape is pressed, or the visitor clicks or tabs away.
 */
export function Why({ name, reason, children }: { name: string; reason: string[]; children: React.ReactNode }) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const id = useId();
  const open = hovered || pinned;

  useEffect(() => {
    if (!open) return;
    const close = () => {
      setHovered(false);
      setPinned(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onPress = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <div
      ref={wrap}
      className="why"
      onPointerLeave={() => setHovered(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPinned(false);
      }}
    >
      <p className="title">
        {children}{" "}
        <button
          type="button"
          className="why-button"
          aria-label={`Why I built it: ${name}`}
          aria-expanded={open}
          aria-controls={id}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setHovered(true);
          }}
          onClick={() => {
            // Pressing again closes it, even while the mouse is still over the button.
            if (pinned) setHovered(false);
            setPinned(!pinned);
          }}
        >
          Why I built it
          <span className="why-mark" aria-hidden="true">
            {open ? "−" : "+"}
          </span>
        </button>
      </p>
      <div id={id} className="why-card" hidden={!open}>
        <div className="why-story">
          {reason.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
