import { galleryFiles } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";
import { resolvePhotos } from "@/lib/photos";
import { PhotoSlot } from "./PhotoSlot";

export function Gallery({ t }: { t: Dict }) {
  const photos = resolvePhotos(galleryFiles, t).filter(p => p.src);
  if (!photos.length) return null;
  return (
    <section id="galerie" className="section section-deep">
      <div className="container">
        <div className="split-head">
          <h2>{t.gallery.title}</h2>
          <div className="prose">
            <p>{t.gallery.intro}</p>
          </div>
        </div>
        <ul className="gallery">
          {photos.map((p, i) => (
            <li key={p.file} className={`g${i + 1}`}>
              <a href={p.src!} target="_blank" rel="noopener noreferrer">
                <PhotoSlot photo={p} caption sizes={i === 0 ? "(min-width: 980px) 600px, 92vw" : "(min-width: 980px) 300px, 46vw"} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
