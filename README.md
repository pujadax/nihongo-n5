# 日本語 N5

Application web installable (PWA) pour apprendre le japonais jusqu'au niveau JLPT N5 :
leçons et exercices progressifs, révisions espacées (algorithme FSRS, comme Anki), suivi de progression.
Aucune dépendance, aucun serveur : des fichiers statiques, la progression reste sur l'appareil.

## Contenu de la version 1
- Hiragana et katakana (base, ゛/゜, sons combinés, lecture de mots)
- Unité 1 · Se présenter — Unité 2 · Ceci, cela — Unité 3 · Nombres, heure, prix
- Lire au Japon : enseignes, menus, marques et kana dans 10 polices japonaises
- 21 kanji, ~85 mots, 15 points de grammaire, test de bilan
- Test de niveau adaptatif à l'entrée et « Tester mes acquis » par section

Polices : Shippori Mincho, Yuji Syuku, Yusei Magic, Klee One, Zen Maru Gothic, Hachi Maru Pop,
Dela Gothic One, DotGothic16, Reggae One, Potta One — SIL Open Font License, via Google Fonts,
réduites aux caractères utilisés.

## Mettre en ligne (GitHub Pages)
Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Installer sur iPhone
Ouvrir l'adresse dans Safari → Partager → « Sur l'écran d'accueil ».

## Mettre à jour
Changer `VERSION` dans `sw.js` à chaque publication, pour que les appareils récupèrent la nouvelle version.
