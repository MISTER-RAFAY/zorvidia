"use client";

import { useState } from "react";

type Color = "violet" | "cyan" | "emerald" | "pink" | "orange" | "blue";

export default function FlipCard({
  front,
  back,
  className = "h-64",
  color = "violet",
  direction = "vertical",
  label = "card",
}: {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
  color?: Color;
  direction?: "vertical" | "horizontal";
  label?: string;
}) {
  const [flipped, setFlipped] = useState(false);

  function handleClick(e: React.MouseEvent<HTMLDivElement>) {
    // Let links and buttons inside the card work normally.
    if ((e.target as HTMLElement).closest("a, button")) return;
    setFlipped((v) => !v);
  }

  return (
    <div
      className={`flip flip-${color} ${direction === "horizontal" ? "flip-x" : ""} ${className} relative`}
      data-flipped={flipped}
      onClick={handleClick}
    >
      <button
        type="button"
        className="flip-toggle absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-sm text-white transition hover:bg-black/70"
        aria-expanded={flipped}
        aria-label={`${flipped ? "Hide" : "Show"} details: ${label}`}
        onClick={() => setFlipped((v) => !v)}
      >
        ↻
      </button>
      <div className="flip-inner">
        <div className="flip-face flip-front" aria-hidden={flipped} inert={flipped}>
          {front}
        </div>
        <div className="flip-face flip-back" aria-hidden={!flipped} inert={!flipped}>
          {back}
        </div>
      </div>
    </div>
  );
}
