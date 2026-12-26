# EMI Tech

Site du club EMI Tech (École Mohammadia d'Ingénieurs, Rabat). Next.js (App Router) + TypeScript, sans dépendance UI.

## Démarrage

Avec Node.js 22 et npm, lancer `npm ci` puis `npm run dev`. Ouvrir http://localhost:3000/fr ou http://localhost:3000/en. Pour valider la version de production, lancer `npm run lint` et `npm run build`, puis `npm start`.

## Publication

Copier `.env.example` vers `.env.local` et renseigner les coordonnées officielles et l’URL publique avant compilation. Laisser les champs inconnus vides. Sans adresse e-mail, la page d’adhésion oriente vers le bureau sur le campus. Le formulaire de partenariat utilise le webhook côté serveur, puis l’e-mail si le webhook est absent. Sans destination, le visiteur peut télécharger sa demande pour la transmettre lui-même.

Les dates et descriptions des compétitions se trouvent dans `src/components/Events.tsx`. Les membres, projets et partenaires se configurent dans `src/data/site.ts`. Les autres textes français et anglais sont dans `src/i18n/dictionaries.ts`.
