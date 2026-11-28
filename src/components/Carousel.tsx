"use client";

import { useCallback, useState } from "react";
import type { Photo } from "@/data/site";
import { fmt } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import { PhotoSlot } from "./PhotoSlot";

const DURATION = 6500;
const pad = (n: number) => String(n).padStart(2, "0");

export function Carousel({ slides, t }: { slides: Photo[]; t: Dict["carousel"] }) {
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);

  const go = useCallback((i: number) => setIndex(((i % total) + total) % total), [total]);
  const running = playing && !hold && total > 1;

  return (
    <div
      className="carousel"
      data-intro="5"
      role="region"
      aria-roledescription="carousel"
      aria-label={t.region}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div className="carousel-stage" aria-live={running ? "off" : "polite"}>
        <svg className="carousel-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="12,0 100,0 88,100 0,100" />
        </svg>
        <div className="carousel-frame">
          {slides.map((s, i) => (
            <div
              key={s.file}
              className={`slide${i === index ? " active" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={fmt(t.slide, { i: i + 1, n: total })}
              aria-hidden={i !== index}
            >
              <PhotoSlot photo={s} priority={i === 0} sizes="(min-width: 980px) 560px, 92vw" />
              <span className="slide-tag">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {total > 1 && (
        <div className="carousel-controls">
          <div className="carousel-bars">
            {slides.map((s, i) => (
              <button
                key={s.file}
                type="button"
                className="bar"
                aria-label={fmt(t.bar, { i: i + 1, n: total, label: s.label })}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
              >
                <span
                  key={i === index ? `on-${index}` : "off"}
                  className={`bar-fill${i === index ? " on" : ""}${running ? "" : " held"}`}
                  style={{ animationDuration: `${DURATION}ms` }}
                  onAnimationEnd={i === index ? () => go(index + 1) : undefined}
                />
              </button>
            ))}
          </div>
          <span className="carousel-count" aria-hidden="true">
            {pad(index + 1)} / {pad(total)}
          </span>
          <button type="button" className="icon-btn" aria-label={t.prev} onClick={() => go(index - 1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className="icon-btn" aria-label={t.next} onClick={() => go(index + 1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label={playing ? t.pause : t.play}
            onClick={() => setPlaying((v) => !v)}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7-11 7z" />}
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
