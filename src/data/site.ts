/** TEMPORAIRE : coordonnées de test, utilisées tant que les vraies ne sont pas renseignées. */
const TEMP = {
  email: "contact@emitech.example",
  instagram: "https://instagram.com/emitech_temp",
  linkedin: "https://linkedin.com/company/emitech-temp",
};

export const site = {
  name: "EMI Tech",
  city: "Rabat",
  email: process.env.NEXT_PUBLIC_CLUB_EMAIL || TEMP.email,
  instagram: process.env.NEXT_PUBLIC_CLUB_INSTAGRAM || TEMP.instagram,
  linkedin: process.env.NEXT_PUBLIC_CLUB_LINKEDIN || TEMP.linkedin,
};

export function mailto(subject: string, body?: string): string | null {
  if (!site.email) return null;
  const query = `subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
  return `mailto:${site.email}?${query}`;
}

/** Ancres du menu (les libellés sont dans src/i18n/dictionaries.ts). */
export const navIds = ["club", "bureau", "domaines", "projets", "evenements", "partenaires", "contact"];

export type Photo = { file: string; alt: string; label: string; soon: string; src: string | null };

// Carrousel de l'accueil
export const carouselFiles = ["bureau-emitech.jpg", "campus-emi.jpg", "atelier-club.jpg"];
export const aboutFile = "communaute.jpg";
export const ctfFile = "evenement-ctf.jpg";

// Galerie « Le club en images » 
export const galleryFiles = [1, 2, 3, 4, 5, 6, 7].map((n) => `galerie-${n}.jpg`);

/** Partenaires actuels (logo dans public/images/partenaires/). La bande s'affiche dès qu'il y en a. */
export const sponsors: { name: string; href?: string; logo?: string }[] = [];

export const socials = [
  { label: "Instagram", href: site.instagram },
  { label: "LinkedIn", href: site.linkedin },
  { label: "E-mail", href: site.email ? `mailto:${site.email}` : "" },
].filter((s) => s.href);

/** Défi du terminal : le flag est encodé en base64, jamais écrit en clair dans le code. */
export const CTF_CHALLENGE = "ZW1pe2JpZW52ZW51ZV9kYW5zX2xlX2NsdWJ9";

/** Membres du bureau : à compléter (nom + rôle). La section les affiche dès qu'il y en a. */
export const bureau: { name: string; role: string; photo?: string; handle?: string; href?: string }[] = [];

/** Projets des membres : à compléter. La section les affiche dès qu'il y en a. */
export const projects: { title: string; text: string; tags: string[]; href?: string; photo?: string }[] = [];

/** Domaines : l'ordre des onglets. Les textes sont dans src/i18n/dictionaries.ts (domains.items[id]). */
export const domains = [
  { id: "dev", artifact: "dev", photo: "domaine-dev.jpg" },
  { id: "cyber", artifact: "cyber", photo: "domaine-cyber.jpg" },
  { id: "ia", artifact: "ia", photo: "domaine-ia.jpg" },
  { id: "events", artifact: "events", photo: "domaine-evenements.jpg" },
] as const;
