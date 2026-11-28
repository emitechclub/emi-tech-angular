import Image from "next/image";
import { aboutFile } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";
import { resolvePhotos } from "@/lib/photos";
import { PhotoSlot } from "./PhotoSlot";

export function About({ t }: { t: Dict }) {
  const a = t.about;
  const [photo] = resolvePhotos([aboutFile], t);
  return (
    <section id="club" className="section">
      <div className="container">
        <div className="split-head">
          <h2>{a.title}</h2>
          <div className="prose">
            <p>{a.p1}</p>
            <p>{a.p2}</p>
          </div>
        </div>

        <div className="about-visual">
          <figure className="lineage" aria-label={a.lineage}>
            <div className="lineage-from">
              <span>OMNITECH</span>
              <span>ITAcadEMI</span>
            </div>
            <svg className="lineage-link" viewBox="0 0 64 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 26 H32 V50 H64 M0 74 H32 V50" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <div className="lineage-to">
              <Image src="/images/emitech-logo.png" alt="EMI Tech" width={345} height={175} />
            </div>
          </figure>
          <PhotoSlot photo={photo} ratio="16/10" sizes="(min-width: 980px) 560px, 92vw" />
        </div>

        <dl className="verbs">
          {a.verbs.map(([term, text]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
