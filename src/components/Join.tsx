import { mailto, socials } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";

export function Join({ t }: { t: Dict }) {
  const j = t.join;
  const href = mailto(j.mailSubject);
  return (
    <section id="rejoindre" className="section join">
      <div className="container">
        <div className="join-panel">
          <h2>{j.title}</h2>
          <p>{j.line}</p>
          <div className="actions">
            {href && (
              <a className="btn btn-primary" href={href}>
                {j.write}
              </a>
            )}
            {socials
              .filter((s) => s.label !== "E-mail")
              .map((s) => (
                <a key={s.label} className="btn btn-ghost" href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
