"use client";

import { useSyncExternalStore } from "react";

/**
 * Three colour palettes to choose between. Each is two quiet colours plus one
 * complement from the opposite side of the colour wheel. The choice lives on
 * <html data-palette> and is remembered, like the light/dark toggle.
 * Once a palette is picked for good, this picker can be deleted.
 */
const PALETTES = [
  { id: "blazer", label: "Blazer blue and navy, with lemon", base: "#2d5bb9", pop: "#f6dc2b" },
  { id: "roaster", label: "Deep teal and cream, with orange", base: "#135f5a", pop: "#ee6a22" },
  { id: "orchid", label: "Cream and ink, with orchid pink", base: "#2b2833", pop: "#d9479f" },
] as const;

type PaletteId = (typeof PALETTES)[number]["id"];

/** Reads the palette straight off <html data-palette>, so it stays in sync with the pre-paint script. */
function subscribe(onChange: () => void) {
  const watch = new MutationObserver(onChange);
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-palette"] });
  return () => watch.disconnect();
}
const read = (): PaletteId => {
  const saved = document.documentElement.getAttribute("data-palette");
  return PALETTES.find((p) => p.id === saved)?.id ?? "blazer";
};

function choose(id: PaletteId) {
  const root = document.documentElement;
  if (id === "blazer") root.removeAttribute("data-palette");
  else root.setAttribute("data-palette", id);
  try {
    localStorage.setItem("palette", id);
  } catch {
    /* storage blocked — the choice just won't be remembered */
  }
}

export function PalettePicker() {
  const current = useSyncExternalStore(subscribe, read, () => "blazer" as PaletteId);

  return (
    <div className="palette-picker" role="group" aria-label="Colour palette">
      {PALETTES.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-label={p.label}
          title={p.label}
          aria-pressed={current === p.id}
          onClick={() => choose(p.id)}
          style={{ "--swatch-base": p.base, "--swatch-pop": p.pop } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
