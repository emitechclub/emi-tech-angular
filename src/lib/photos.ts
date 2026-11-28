import { existsSync } from "node:fs";
import path from "node:path";
import type { Photo } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";

const dir = path.join(process.cwd(), "public", "images");

/** Côté serveur uniquement : l'image est utilisée si le fichier existe dans public/images/. */
export function resolvePhoto(file: string, text: { alt: string; label: string }, soon: string): Photo {
  return { file, ...text, soon, src: existsSync(path.join(dir, file)) ? `/images/${file}` : null };
}

/** Résout une liste de fichiers avec les textes de la langue courante. */
export function resolvePhotos(files: readonly string[], t: Pick<Dict, "photos" | "soon">): Photo[] {
  return files.map((f) => resolvePhoto(f, t.photos[f] ?? { alt: f, label: f }, t.soon));
}
