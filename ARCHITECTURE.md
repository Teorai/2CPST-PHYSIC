# Architecture

## Vue d’ensemble

- **Interface** : React 18 + TypeScript, routes déclaratives avec React Router, animations de transition Framer Motion, styles Tailwind (base) complétés par des styles applicatifs.
- **État** : Zustand persiste les préférences et la progression locale; la donnée de cours est chargée par le repository.
- **Domaine** : types `Chapter`, `Lesson`, `Question` et `LearningData` dans `src/domain/types.ts`.
- **Données** : le jeu de démonstration JSON se trouve dans `src/data/seed.ts`; les éléments pédagogiques sont explicitement à vérifier.
- **Persistance** : `LocalRepository` est le choix par défaut et conserve le contenu importé dans localStorage. `FirestoreRepository` est l’adaptateur Firebase facultatif.
- **PWA** : `vite-plugin-pwa` génère le manifeste et le service worker lors du build; l’icône générique est définie dans `public/icon.svg`.

## Flux d’administration

L’import JSON est validé par `parseLearningData` avant de remplacer les données dans le repository. L’export télécharge le contenu courant. Le PIN de démonstration est codé côté client uniquement et ne doit jamais être traité comme une authentification.

## Limites de déploiement

Le mode hors ligne s’appuie sur le stockage local du navigateur. Firebase n’est pas initialisé par défaut. Avant mise en production, il faut brancher une configuration Firebase, définir les règles d’accès, remplacer l’icône générique par les variantes de marque nécessaires, tester le parcours d’import et remplacer le contenu de démonstration par des sources validées.

## Comptes, progression et intégrité

- `LocalRepository` reste l’adaptateur invité/démonstration.
- Firebase Authentication gère les comptes ENSH et les vérifications d’e-mail.
- `users/{uid}` contient le profil privé; `publicProfiles/{uid}` contient seulement le nom affiché, le groupe, XP, étoiles, précision et badge.
- `progress/{uid}/levels/{levelId}`, `reading/{uid}/resources/{resourceId}` et `matricules/{matricule}` sont les autres documents pédagogiques.
- Les règles Firestore vérifient la propriété, le domaine ENSH, l’e-mail vérifié, le format du matricule et les bornes simples des résultats.
- Cette intégrité réduit la triche opportuniste mais ne la rend pas impossible. Les classements utilisés officiellement doivent être revus par le professeur.

## Évolution Cloud Functions

Sur Blaze, déplacer le calcul XP, les validations de niveau, l’anti-farming et la mise à jour atomique des totaux dans des Cloud Functions ou des transactions serveur. Les clients ne devraient plus recevoir la récompense complète lors d’une rejouée.

## Multi-module architecture

`src/modules/modules.ts` is the source of truth for module titles, status and background scene IDs. Existing and newly authored chapters, lessons and questions carry `moduleId`.

The initial loading view owns the lazy atom scene. Normal screens use `LiveBackground` with the calm, waves/vibration or electromagnetism/optics scene selected by route/module context. The live host uses fixed-step canvas rendering and releases lazy scene resources on unmount.

`mistakes/{uid}/items/{questionId}` stores owner-only mistake records. Guest mistakes queue in localStorage and synchronize after login.
