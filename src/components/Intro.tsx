"use client";

import { useEffect, useRef, useState } from "react";
import Crosshair, { type CrosshairApi } from "./effects/Crosshair";

const STEP = 620;

/**
 * Intro au chargement : un réticule traverse l'écran, se verrouille sur chaque élément marqué
 * `data-intro="n"` (dans l'ordre de n) et le « construit » à cet endroit.
 * Joué une fois par session ; un clic, une touche ou un défilement l'accélère.
 * Le script du <head> (layout) pose la classe `intro-pending` qui masque les éléments en attendant.
 */
export function Intro() {
  const api = useRef<CrosshairApi | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (document.documentElement.classList.contains("intro-pending")) setActive(true);
  }, []);

  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-intro]")).sort(
      (a, b) => Number(a.dataset.intro) - Number(b.dataset.intro),
    );
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    let finished = false;
    let unmount = 0;

    const build = (el: HTMLElement) => el.setAttribute("data-intro-built", "");

    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach(window.clearTimeout);
      els.forEach((el) => !el.hasAttribute("data-intro-built") && build(el));
      api.current?.lock(null);
      api.current?.show(false);
      root.classList.replace("intro-pending", "intro-done");
      try {
        sessionStorage.setItem("emitech-intro", "1");
      } catch {}
      unmount = window.setTimeout(() => setActive(false), 900);
    };

    const skip = () => finish();
    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, skip, { once: true, passive: true }));

    api.current?.moveTo(window.innerWidth / 2, window.innerHeight / 2, true);
    api.current?.show(true);
    later(() => api.current?.pulse(), 150);

    els.forEach((el, i) => {
      const t = 450 + i * STEP;
      later(() => {
        const r = el.getBoundingClientRect();
        const visible = r.bottom > 0 && r.top < window.innerHeight;
        if (!visible) {
          build(el);
          return;
        }
        api.current?.moveTo(r.left + r.width / 2, r.top + r.height / 2);
        later(() => {
          api.current?.lock(el);
          api.current?.glitch();
        }, Math.round(STEP * 0.4));
        later(() => {
          build(el);
          api.current?.pulse();
        }, Math.round(STEP * 0.6));
        later(() => api.current?.lock(null), STEP - 60);
      }, t);
    });
    later(finish, 450 + els.length * STEP + 400);

    return () => {
      timers.forEach(window.clearTimeout);
      window.clearTimeout(unmount);
      events.forEach((e) => window.removeEventListener(e, skip));
    };
  }, [active]);

  if (!active) return null;
  return <Crosshair apiRef={api} color="#7db2ff" thickness={1} opacity={0.9} fade={0.55} smoothing={0.45} showCoordinates targetEffect="lock" />;
}
