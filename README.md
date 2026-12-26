# EMI Tech

Site bilingue du club de l’École Mohammadia d’Ingénieurs, développé avec Angular 21 et TypeScript. Le serveur Express sert les pages et l’API de partenariat.

## Lancer le projet

Utiliser Node.js 24 et npm. Exécuter `npm ci`, `npm run build`, puis `npm start`. Ouvrir http://127.0.0.1:3000/fr ou http://127.0.0.1:3000/en. Pour travailler sur les composants, lancer `npm run dev` dans un autre terminal. Le serveur de développement transmet les requêtes API au serveur local sur le port 3000.

## Personnaliser le site

- Dans `src/data/site.ts`, renseigner les URL complètes de LinkedIn et Instagram et l’adresse publique du club. Recompiler après toute modification.
- Dans `src/home.html`, l’élément `hero-visual` réserve la colonne de droite. Pour y ajouter un visuel, déposer le fichier dans `public/images` et insérer une balise `img` avec un texte alternatif adapté. Retirer `aria-hidden` si le visuel apporte une information.
- Les logos des deux clubs fondateurs proviennent de la présentation 2026–2027. Les fichiers dans `public/images` peuvent être remplacés par les originaux en haute résolution.
- Les traductions se trouvent dans `src/i18n/dictionaries.ts` et les dates des compétitions dans `src/main.ts`.
- Définir `SPONSOR_WEBHOOK_URL` dans l’environnement du serveur pour recevoir les demandes de partenariat. Sans webhook, le formulaire prépare un e-mail si une adresse est configurée ou propose un fichier texte à télécharger.
