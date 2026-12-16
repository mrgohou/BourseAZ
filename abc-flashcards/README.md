# ABC Facile

Jeu de flashcards pour apprendre l'alphabet aux enfants de 2 ans, en français, anglais et espagnol.
Application web installable (PWA) qui fonctionne aussi hors ligne.

## Déroulé
1. On choisit la langue et on tape le prénom de l'enfant ; un tutoriel en 4 étapes est lu à voix haute.
2. Tableau A–Z (27 lettres en espagnol avec Ñ) ; une étoile par lettre finie.
3. Carte : 1er toucher = nom de la lettre + son (« bé… B fait beu »), avec la prononciation écrite.
   Touchers suivants = 3 à 4 mots illustrés à l'aquarelle, découpés en syllabes.
   « Répéter » relit le mot syllabe par syllabe. Après le dernier mot, la carte passe seule à la lettre suivante.
4. Volume réglable ; espace parent par appui long sur la roue (langue, tutoriel, étoiles, installation).

## Fichiers
- `www/` : l'application web (la même pour le navigateur et les applis mobiles).
  - `index.html` : l'application ; `data.js` : mots, syllabes, noms et sons des lettres, emoji de secours.
  - `img/<clé>.webp` : illustrations aquarelle générées par IA.
  - `manifest.webmanifest`, `sw.js`, `icons/` : installation web et mode hors ligne.
- `android/`, `ios/` : projets natifs Capacitor (identifiant `com.sawagroup.abcfacile`).
- `assets/` : icône et écran de démarrage sources (les tailles natives sont générées à partir d'eux).
- `tools/` : description, planches et découpage des illustrations.

## Applis mobiles (Capacitor)
Dans l'appli, la voix passe par le moteur de synthèse vocale du téléphone (plugin text-to-speech),
le bouton retour d'Android ramène au tableau, et l'appli marche hors ligne.

Après chaque changement dans `www/` : `npx cap sync` (Node 24 requis).

**Android**
- APK de test : construit automatiquement par GitHub Actions (onglet Actions, artefact `abc-facile-debug-apk`), ou en local avec Android Studio : `npm run android:debug`.
- Play Store : créer une clé de signature, puis `npm run android:release` pour produire le fichier `.aab`.

**iOS** (Mac avec Xcode requis)
- `npx cap open ios`, choisir son équipe Apple Developer dans « Signing & Capabilities », puis lancer sur un iPhone ou archiver pour l'App Store.

## Lancer la version web en local
```
npm run serve
```
puis ouvrir http://localhost:8000. L'installation web demande un site en HTTPS (GitHub Pages, Vercel, Netlify…).
