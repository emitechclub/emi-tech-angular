"use client";

import { useState } from "react";
import { domains, mailto, socials } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";

export function Join({ t }: { t: Dict }) {
  const j = t.join;
  const fr = t.htmlLang === "fr";
  const [interest, setInterest] = useState("");
  const body = interest
    ? (fr ? `Bonjour, je souhaite rejoindre EMI Tech et découvrir le domaine « ${interest} ». Comment participer ?`
      : `Hello, I would like to join EMI Tech and explore ${interest}. How can I take part?`)
    : "";
  const href = mailto(j.mailSubject, body);
  return (
    <section id="rejoindre" className="section join">
      <div className="container">
        <div className="join-panel">
          <h2>{j.title}</h2>
          <p>{href ? j.line : fr
            ? "Retrouve le bureau d’EMI Tech sur le campus de l’EMI à Rabat pour connaître les modalités d’adhésion."
            : "Meet the EMI Tech board on campus in Rabat to ask about membership."}</p>
          {href && (
            <label className="interest">
              {fr ? "Domaine qui t’intéresse" : "Your area of interest"}
              <select value={interest} onChange={e => setInterest(e.target.value)}>
                <option value="">{fr ? "Je souhaite découvrir le club" : "I want to explore the club"}</option>
                {domains.map(({ id }) => <option key={id}>{t.domains.items[id].label}</option>)}
              </select>
            </label>
          )}
          <div className="actions">
            {href && (
              <a className="btn btn-primary" href={href}>
                {j.write}
              </a>
            )}
            {!href && <a className="btn btn-primary" href="#bureau">{t.terminal.teamLink}</a>}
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
