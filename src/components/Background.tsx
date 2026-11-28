"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Le shader n'est chargé qu'après l'intro : sa compilation ne fait pas saccader l'animation d'ouverture.
const GradientASCII = dynamic(() => import("./effects/GradientASCII"), { ssr: false });

type Nav = Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };

/** Appareils pour lesquels l'animation plein écran coûterait trop (mobile, économie de données, peu de mémoire/cœurs). */
function lowPower(): boolean {
  const n = navigator as Nav;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  return (
    n.connection?.saveData === true ||
    (n.deviceMemory !== undefined && n.deviceMemory <= 2) ||
    (n.hardwareConcurrency || 8) <= 2 ||
    (coarse && window.innerWidth <= 1024)
  );
}

/** Fond du site : dégradé en caractères ASCII (WebGL) sur ordinateur, simple dégradé CSS ailleurs. */
export function Background() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (lowPower()) return;
    const root = document.documentElement;
    let idle = 0;
    let timer = 0;
    const start = () => setAnimated(true);
    const schedule = (delay: number) => {
      timer = window.setTimeout(() => {
        if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(start, { timeout: 2500 });
        else start();
      }, delay);
    };

    let observer: MutationObserver | undefined;
    if (root.classList.contains("intro-pending")) {
      observer = new MutationObserver(() => {
        if (root.classList.contains("intro-pending")) return;
        observer?.disconnect();
        schedule(900); // laisse le réticule se retirer avant de lancer le fond
      });
      observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    } else {
      schedule(500);
    }

    return () => {
      observer?.disconnect();
      window.clearTimeout(timer);
      if (idle) window.cancelIdleCallback(idle);
    };
  }, []);

  return (
    <div className={`bg${animated ? "" : " bg-static"}`} aria-hidden="true">
      {animated && (
        <GradientASCII
          colors={["#071a66", "#1f5fe0", "#4f9bff", "#cfe3ff"]}
          shape="rise"
          characters=" .:=+x01X#@"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
          cellSize={16}
          density={0.8}
          glyphOpacity={0.6}
          gradientOpacity={0.5}
          glow={0.18}
          grain={0.05}
          flicker={0.2}
          softness={0.6}
          flow={0.6}
          speed={0.8}
          scrambleRadius={0.08}
          clickEffect="wave"
          dpr={1}
        />
      )}
    </div>
  );
}
