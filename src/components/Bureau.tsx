import Image from "next/image";
import { bureau } from "@/data/site";
import { fmt } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import { resolvePhoto } from "@/lib/photos";
import { PhotoSlot } from "./PhotoSlot";

export function Bureau({ t }: { t: Dict }) {
  const b = t.bureau;
  return (
    <section id="bureau" className="section section-deep">
      <div className="container">
        <div className="split-head">
          <h2>{b.title}</h2>
          <div className="prose">
            <p>{b.p1}</p>
            <p>{b.p2}</p>
            <a className="text-link" href="#rejoindre">
              {b.link}
            </a>
          </div>
        </div>

        <figure className="bureau-figure">
          <div className="bureau-frame">
            <Image
              src="/images/bureau-emitech.jpg"
              alt={b.photoAlt}
              width={2400}
              height={1350}
              sizes="(min-width: 1200px) 1100px, 92vw"
              className="bureau-photo"
            />
          </div>
          <figcaption>{b.caption}</figcaption>
        </figure>

        {bureau.length > 0 && (
          <ul className="members">
            {bureau.map((m, i) => {
              const photo = resolvePhoto(
                m.photo ?? `bureau/${m.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`,
                { alt: fmt(b.portrait, { name: m.name }), label: m.name },
                t.soon,
              );
              const card = (
                <>
                  <div className="member-id">
                    <span>membre_{String(i + 1).padStart(2, "0")}</span>
                    <span>{m.handle ?? ""}</span>
                  </div>
                  <PhotoSlot photo={photo} ratio="1/1" sizes="(min-width: 860px) 260px, 46vw" />
                  <div className="member-body">
                    <strong>{m.name}</strong>
                    <span>{m.role}</span>
                  </div>
                </>
              );
              return (
                <li key={m.name} className="member">
                  {m.href ? (
                    <a href={m.href} target="_blank" rel="noopener noreferrer">
                      {card}
                    </a>
                  ) : (
                    card
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
