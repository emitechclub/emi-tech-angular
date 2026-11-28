import { ctfFile } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";
import { resolvePhotos } from "@/lib/photos";
import { CtfButton } from "./CtfButton";
import { PhotoSlot } from "./PhotoSlot";

export function Events({ t }: { t: Dict }) {
  const e = t.events;
  const [photo] = resolvePhotos([ctfFile], t);
  return (
    <section id="evenements" className="section section-raised">
      <div className="container">
        <div className="split-head">
          <h2>{e.title}</h2>
          <div className="prose">
            <p>{e.intro}</p>
          </div>
        </div>

        <article className="event">
          <div className="event-name" aria-hidden="true">
            {e.badge}
          </div>
          <div className="event-body">
            <h3>{e.name}</h3>
            <p className="event-when">{e.when}</p>
            <p>{e.text}</p>
            <CtfButton label={e.cta} />
          </div>
          <PhotoSlot photo={photo} className="event-photo" sizes="(min-width: 860px) 360px, 92vw" />
        </article>
      </div>
    </section>
  );
}
