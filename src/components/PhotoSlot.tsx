import Image from "next/image";
import type { Photo } from "@/data/site";

type Props = {
  photo: Photo;
  /** Ratio CSS ("16/9"). Sans ratio, le cadre remplit son parent. */
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  /** Affiche la légende sur la photo. */
  caption?: boolean;
  className?: string;
};

export function PhotoSlot({ photo, ratio, sizes = "(min-width: 1200px) 560px, 92vw", priority = false, caption = false, className = "" }: Props) {
  return (
    <div className={`photo ${className}`.trim()} style={ratio ? { aspectRatio: ratio } : undefined}>
      {photo.src ? (
        <>
          <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />
          {caption && <span className="photo-caption">{photo.label}</span>}
        </>
      ) : (
        <div className="photo-empty" role="img" aria-label={`${photo.alt} (${photo.soon})`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="9" cy="11" r="1.6" />
            <path d="M3 17l5-4 4 3 3-2 6 4" />
          </svg>
          <strong>{photo.label}</strong>
          <span>{photo.soon}</span>
        </div>
      )}
    </div>
  );
}
