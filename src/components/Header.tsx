"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { navIds } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export function Header({ t, lang }: { t: Dict["nav"]; lang: Locale }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const other = lang === "fr" ? "en" : "fr";

  // Section active + barre de progression + état « défilé »
  useEffect(() => {
    const ids = [...navIds, "rejoindre"].filter((id) => id !== "contact");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
        if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
        setScrolled(window.scrollY > 8);
        // Le pied de page est trop court pour atteindre la zone de détection : on le gère en bas de page.
        if (max > 0 && window.scrollY >= max - 2) setActive("contact");
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Menu mobile : Échap, retour au bureau, pas de défilement derrière
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 860 && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`} data-intro="1">
      <div className="container header-row">
        <a href="#top" className="brand" aria-label={t.logo} onClick={() => setOpen(false)}>
          <Image src="/images/emitech-logo.png" alt="" width={345} height={175} priority className="brand-logo" />
        </a>
        <div className="header-right">
        <nav id="menu" className={`nav${open ? " open" : ""}`} aria-label={t.label}>
          {navIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {t.links[id]}
            </a>
          ))}
          <a className="btn btn-primary nav-cta-menu" href="#rejoindre" onClick={() => setOpen(false)}>
            {t.cta}
          </a>
        </nav>
        <div className="header-actions">
          <a className="lang-switch" href={`/${other}`} hrefLang={other} lang={other} aria-label={t.switchLabel}>
            {t.switchText}
          </a>
          <a className="btn btn-primary nav-cta" href="#rejoindre" onClick={() => setOpen(false)}>
            {t.cta}
          </a>
        </div>
        </div>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? t.closeMenu : t.openMenu}</span>
          <span className="menu-bars" aria-hidden="true" />
        </button>
      </div>
      <div className="progress" ref={bar} aria-hidden="true" />
    </header>
  );
}
