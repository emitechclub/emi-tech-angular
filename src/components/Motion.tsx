"use client";

import { useEffect } from "react";

const GLOW = ".domains, .event, .partner-list li, .verbs > div, .member, .project";
const REVEAL =
  ".split-head, .about-visual, .verbs > div, .bureau-figure, .members > li, .domains, .project, .event, .gallery li, .partner-list li, .partner-cta, .sponsor-strip, .join-panel, .terminal-layout > *";

/** Animations de défilement et lueur qui suit le curseur. Ne rend rien. */
export function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll<HTMLElement>(GLOW).forEach((el) => el.classList.add("glow"));
    let moveFrame = 0;
    let lastMove: PointerEvent | null = null;
    const onMove = (e: PointerEvent) => {
      lastMove = e;
      if (moveFrame) return;
      moveFrame = requestAnimationFrame(() => {
        moveFrame = 0;
        const ev = lastMove;
        const el = (ev?.target as Element | null)?.closest<HTMLElement>(".glow");
        if (!ev || !el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${ev.clientX - r.left}px`);
        el.style.setProperty("--my", `${ev.clientY - r.top}px`);
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    let pending: HTMLElement[] = [];
    let frame = 0;
    const check = () => {
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
          el.classList.add("in");
          return false;
        }
        return true;
      });
      if (pending.length === 0) detach();
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(check);
    };
    const detach = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };

    if (!reduce) {
      document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        const index = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
        el.style.setProperty("--d", `${Math.min(index, 6) * 70}ms`);
        el.classList.add("reveal");
        pending.push(el);
      });
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      check();
    }

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(moveFrame);
      detach();
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}
