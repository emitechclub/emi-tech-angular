import type { CSSProperties } from "react";
import { carouselFiles } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";
import { resolvePhotos } from "@/lib/photos";
import { Carousel } from "./Carousel";
import { RotatingWord } from "./RotatingWord";

export function Hero({ t }: { t: Dict }) {
  const slides = resolvePhotos(carouselFiles, t);
  const { hero } = t;
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 aria-label={hero.title} data-intro="2">
            <span aria-hidden="true">
              {hero.words.map((word, i) => (
                <span key={word}>
                  <span className="w" style={{ "--i": i } as CSSProperties}>
                    <span>{word}</span>
                  </span>{" "}
                </span>
              ))}
              <RotatingWord words={hero.rotating} order={hero.words.length} />
            </span>
          </h1>
          <p className="lead" data-intro="3">
            {hero.lead}
          </p>
          <div className="actions" data-intro="4">
            <a className="btn btn-primary" href="#rejoindre">
              {hero.join}
            </a>
            <a className="btn btn-ghost" href="#domaines">
              {hero.domains}
            </a>
          </div>
        </div>
        <Carousel slides={slides} t={t.carousel} />
      </div>
    </section>
  );
}
