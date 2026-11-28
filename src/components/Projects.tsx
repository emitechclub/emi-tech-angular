import { mailto, projects } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";
import { resolvePhotos } from "@/lib/photos";
import { PhotoSlot } from "./PhotoSlot";

export function Projects({ t }: { t: Dict }) {
  const p = t.projects;
  const href = mailto(p.mailSubject) ?? "#rejoindre";
  return (
    <section id="projets" className="section">
      <div className="container">
        <div className="split-head">
          <h2>{p.title}</h2>
          <div className="prose">
            <p>{p.intro}</p>
          </div>
        </div>

        {projects.length > 0 ? (
          <div className="project-grid">
            {projects.map((item) => (
              <article key={item.title} className="project">
                {item.photo && (
                  <PhotoSlot photo={resolvePhotos([item.photo], t)[0]} ratio="16/10" sizes="(min-width: 860px) 360px, 92vw" />
                )}
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <p className="tags">{item.tags.join(", ")}</p>
                {item.href && (
                  <a className="text-link" href={item.href}>
                    {p.view}
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="empty">
            <h3>{p.emptyTitle}</h3>
            <p>{p.emptyText}</p>
            <a className="btn btn-ghost" href={href}>
              {p.emptyCta}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
