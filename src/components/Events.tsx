import type { Dict } from "@/i18n/dictionaries";
import { CtfButton } from "./CtfButton";

export function Events({ t }: { t: Dict }) {
  const fr = t.htmlLang === "fr";
  const events = fr ? [
    ["Décembre 2026", "CTF local", "1 journée · Niveau intermédiaire",
      "Une compétition à l’EMI ouverte à toutes les catégories. Entraîne-toi à décoder un message dans notre terminal avant de participer."],
    ["Avril 2027", "CTF interuniversitaire", "2 jours · Équipes de 4 à 6",
      "Forme une équipe avec tes camarades et affronte des étudiants d’autres universités sur des défis de cybersécurité."],
  ] : [
    ["December 2026", "Local CTF", "1 day · Intermediate",
      "A competition at EMI open to all categories. Practise decoding a message in our terminal before taking part."],
    ["April 2027", "Inter-university CTF", "2 days · Teams of 4 to 6",
      "Build a team with your classmates and take on students from other universities in cybersecurity challenges."],
  ];
  return (
    <section id="evenements" className="section section-raised">
      <div className="container">
        <div className="split-head">
          <h2>{fr ? "Programme 2026–2027" : "2026–2027 programme"}</h2>
          <p className="prose">{fr
            ? "Deux compétitions Capture the Flag sont prévues. Les dates exactes seront annoncées par le club."
            : "Two Capture the Flag competitions are planned. The club will announce the exact dates."}</p>
        </div>
        {events.map(([month, title, format, description]) => (
          <details className="agenda" key={title}>
            <summary><span>{month}</span><strong>{title}</strong><span>{format}</span></summary>
            <div className="agenda-detail">
              <p>{description}</p>
              <a className="text-link" href="#rejoindre">{t.hero.join} ↗</a>
            </div>
          </details>
        ))}
        <div className="actions"><CtfButton label={t.events.cta} /></div>
      </div>
    </section>
  );
}
