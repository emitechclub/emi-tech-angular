import Image from "next/image";
import type { Dict } from "@/i18n/dictionaries";

export function Hero({ t }: { t: Dict }) {
  const fr = t.htmlLang === "fr";
  const stats = fr
    ? [["16", "semaines de formation"], ["3", "séances par semaine"], ["2", "compétitions CTF"]]
    : [["16", "weeks of training"], ["3", "sessions per week"], ["2", "CTF competitions"]];
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="season">Rabat, {fr ? "Maroc" : "Morocco"} <span>2026 — 2027</span></p>
            <h1>{fr ? <>Le club<br /><em>informatique</em><br />de l’EMI.</> :
              <>EMI’s<br /><em>computing</em><br />club.</>}</h1>
            <p className="lead">{t.hero.lead}</p>
            <div className="actions">
              <a className="btn btn-primary" href="#rejoindre">{t.hero.join} <span aria-hidden="true">↗</span></a>
              <a className="btn btn-ghost" href="#evenements">{fr ? "Voir le programme" : "View programme"} <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="chip">
            <Image src="/images/processor.webp" alt="" width={1254} height={1254} unoptimized preload />
          </div>
        </div>
        <dl className="season-stats">
          {stats.map(([number, label]) => (
            <div key={label}><dt>{label}</dt><dd>{number}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
