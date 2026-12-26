"use client";

import { useRef, useState } from "react";
import { domains, type Photo } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";
import { PhotoSlot } from "./PhotoSlot";

function Artifact({ kind, a }: { kind: (typeof domains)[number]["artifact"]; a: Dict["domains"]["art"] }) {
  switch (kind) {
    case "dev":
      return (
        <pre>
          <code>
            <span className="c-dim">{a.devComment}</span>
            {a.devCode}
          </code>
        </pre>
      );
    case "cyber":
      return (
        <pre>
          <code>
            <span className="c-dim">{a.cyberScan}</span>
            {a.cyberPorts}
            <span className="c-dim">{a.cyberCat}</span>
            {a.cyberFlag}
          </code>
        </pre>
      );
    case "ia":
      return (
        <div className="chart" aria-hidden="true">
          <svg viewBox="0 0 320 150">
            <path d="M28 12 V124 H312" fill="none" stroke="currentColor" strokeOpacity=".35" />
            <polyline
              points="32,24 72,58 112,80 152,94 192,104 232,110 272,114 308,116"
              fill="none"
              stroke="var(--blue-text)"
              strokeWidth="2.5"
            />
            <text x="34" y="144" className="c-dim">{a.iaX}</text>
            <text x="34" y="14" className="c-dim">{a.iaY}</text>
          </svg>
        </div>
      );
    default:
      return (
        <pre>
          <code>
            <span className="c-dim">{a.eventsLs}</span>
            {a.eventsDirs}
          </code>
        </pre>
      );
  }
}

export function Domains({ t, photos }: { t: Dict["domains"]; photos: Photo[] }) {
  const [index, setIndex] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = domains.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (i + 1) % domains.length
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (i - 1 + domains.length) % domains.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setIndex(next);
    refs.current[next]?.focus();
  };

  const d = domains[index];
  const copy = t.items[d.id];

  return (
    <section id="domaines" className="section section-raised">
      <div className="container">
        <div className="split-head">
          <h2>{t.title}</h2>
          <div className="prose">
            <p>{t.intro}</p>
          </div>
        </div>

        <div className="domains">
          <div className="domain-tabs" role="tablist" aria-label={t.tablist} aria-orientation="vertical">
            {domains.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                role="tab"
                id={`tab-${x.id}`}
                aria-selected={i === index}
                aria-controls={`panel-${x.id}`}
                tabIndex={i === index ? 0 : -1}
                onClick={() => setIndex(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                {t.items[x.id].label}
              </button>
            ))}
          </div>
          <div className="domain-panel" key={d.id} role="tabpanel" id={`panel-${d.id}`} aria-labelledby={`tab-${d.id}`}>
            <h3>{copy.title}</h3>
            <p>{copy.text}</p>
            <div className={photos[index].src ? "panel-media" : "panel-media single"}>
              <div className="artifact">
                <Artifact kind={d.artifact} a={t.art} />
              </div>
              {photos[index].src && <PhotoSlot photo={photos[index]} sizes="(min-width: 860px) 320px, 92vw" />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
