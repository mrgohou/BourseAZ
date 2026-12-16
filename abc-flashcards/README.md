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
- `index.html` : l'application.
- `data.js` : mots, syllabes, noms et sons des lettres pour chaque langue ; emoji de secours.
- `img/<clé>.webp` : illustrations aquarelle générées par IA (une par clé de mot).
- `manifest.webmanifest`, `sw.js`, `icons/` : installation et mode hors ligne.
- `tools/` : description des illustrations (`desc.py`), répartition en planches 3×3 (`sheets.json`) et découpage (`slice.py`).

## Lancer en local
```
python3 -m http.server 8000
```
puis ouvrir http://localhost:8000. L'installation demande un site en HTTPS (GitHub Pages, Vercel, Netlify…).
