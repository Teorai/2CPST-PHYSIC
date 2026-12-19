# Physique • 2CPS

Application mobile-first de révision, construite avec React 18, TypeScript et Vite. Elle prend désormais en charge l’arabe (RTL), le français et l’anglais. Le mode invité reste local; les comptes ENSH utilisent Firebase Authentication et Firestore.

## Démarrer

```bash
npm install
npm run dev
npm run build
npm run lint
npm test
npm run check:i18n
npm run emulators
npm run test:rules
```

Le dépôt local (`LocalRepository`) et son jeu JSON de démonstration sont utilisés par défaut. Les contenus fournis dans `src/data/seed.ts` sont des exemples d’interface, portent `needsReview: true` et ne sont ni un programme officiel ni des conseils d’examen. Aucun PDF source n’ayant été fourni, remplacez et faites vérifier le contenu avant toute utilisation pédagogique.

## Administration et données

L’accès à `/admin` exige un compte Firebase dont le token possède le claim personnalisé `admin`. Le PIN affiché reste une confirmation facultative. Les données de progression invitées restent locales. Voir `FIREBASE_SETUP.md`.

`FirestoreRepository` est fourni comme adaptateur de contenu. Les comptes et classements utilisent Firebase avec les données publiques/privées décrites dans `ARCHITECTURE.md`.

L’application comprend un manifeste PWA et une icône SVG générique. Préparez des icônes de marque adaptées aux plateformes avant une distribution complète sur les stores.

## Modules and backgrounds

- `physique_03` is active with the five-vibration/wave chapters.
- `physique_04` is coming soon with a preview gateway and an electromagnetism/optics scene.
- The atom scene loads only on the initial splash and is removed from normal screens.
- Module definitions are in `src/modules/modules.ts`; activating Physique 04 requires changing only its registry status and adding content.
- Routes are module-scoped under `/m/:moduleId/...`.

## Contenu ENSH Physique 03

Les fichiers source fournis ont été copiés dans `public/content/`. Les PDFs texte ont également été convertis en fichiers `.txt` dans `public/content/extracted/` pour permettre la revue. Les cours scannés et les photos sont OCRés séparément et leurs résultats doivent être relus par le professeur.

Le jeu initial de `src/data/seed.ts` contient cinq chapitres Physique 03 et des questions dérivées d’énoncés/corrigés ENSH présents dans le dossier source. Toutes les données pédagogiques portent `needsReview: true` tant que leur validation n’est pas terminée. Voir `CONTENT_REVIEW.md`.
