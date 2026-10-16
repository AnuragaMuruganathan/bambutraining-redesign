"use client";

import { useState } from "react";

/** Pauses the scrolling testimonial rows for touch and keyboard users (hover only covers mice). */
export function MarqueeToggle() {
  const [paused, setPaused] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={paused}
      onClick={(e) => {
        const next = !paused;
        setPaused(next);
        e.currentTarget.closest("section")?.toggleAttribute("data-paused", next);
      }}
      className="btn btn-ghost min-h-11 shrink-0 gap-2 self-start px-4 text-sm motion-reduce:hidden sm:self-auto"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 fill-current">
        {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />}
      </svg>
      {paused ? "Play" : "Pause"}
    </button>
  );
}
