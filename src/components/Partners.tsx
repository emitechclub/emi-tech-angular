import Image from "next/image";
import { sponsors } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";
import { SponsorButton, SponsorDialog } from "./SponsorDialog";

export function Partners({ t }: { t: Dict }) {
  const p = t.partners;
  return (
    <section id="partenaires" className="section">
      <div className="container">
        <div className="split-head">
          <h2>{p.title}</h2>
          <div className="prose">
            <p>{p.intro}</p>
          </div>
        </div>

        <ul className="partner-list">
          {p.items.map(([kind, title, text]) => (
            <li key={title}>
              <span className="partner-kind">{kind}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>

        {sponsors.length > 0 && (
          <ul className="sponsor-strip" aria-label={p.strip}>
            {sponsors.map((s) => {
              const inner = s.logo ? (
                <Image src={s.logo} alt={s.name} width={160} height={64} />
              ) : (
                <span>{s.name}</span>
              );
              return (
                <li key={s.name}>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </li>
              );
            })}
          </ul>
        )}

        <div className="partner-cta">
          <p>{p.cta}</p>
          <SponsorButton>{p.button}</SponsorButton>
        </div>
      </div>
      <SponsorDialog t={t.sponsor} />
    </section>
  );
}
