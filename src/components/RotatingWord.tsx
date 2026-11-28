"use client";

import { useEffect, useState, type CSSProperties } from "react";

/** Dernier mot du titre : change toutes les ~3 s (immobile si l'animation est réduite). */
export function RotatingWord({ words, order }: { words: string[]; order: number }) {
  const [state, setState] = useState({ current: 0, previous: -1 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setState((s) => ({ current: (s.current + 1) % words.length, previous: s.current }));
    }, 3200);
    return () => window.clearInterval(timer);
  }, [words.length]);

  return (
    <span className="w rot" style={{ "--i": order } as CSSProperties}>
      <span className="rot-stack">
        {words.map((w, n) => (
          <span key={w} className={n === state.current ? "on" : n === state.previous ? "out" : undefined}>
            {w}
          </span>
        ))}
      </span>
    </span>
  );
}
