# 日本語 N5

Application web installable (PWA) pour apprendre le japonais jusqu'au niveau JLPT N5 :
leçons et exercices progressifs, révisions espacées (algorithme FSRS, comme Anki), suivi de progression.
Aucune dépendance, aucun serveur : des fichiers statiques, la progression reste sur l'appareil.

## Contenu de la version 1
- Hiragana et katakana (base, ゛/゜, sons combinés, lecture de mots)
- Unité 1 · Se présenter — Unité 2 · Ceci, cela — Unité 3 · Nombres, heure, prix
- 21 kanji, ~85 mots, 15 points de grammaire, test de bilan

## Mettre en ligne (GitHub Pages)
Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Installer sur iPhone
Ouvrir l'adresse dans Safari → Partager → « Sur l'écran d'accueil ».

## Mettre à jour
Changer `VERSION` dans `sw.js` à chaque publication, pour que les appareils récupèrent la nouvelle version.
