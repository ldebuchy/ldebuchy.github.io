# Portfolio loicdebuchy.com

Portfolio one-page de Loïc Debuchy, élève ingénieur en informatique et IA, servi par GitHub Pages sur le domaine loicdebuchy.com. Objectif immédiat : décrocher un stage de fin d'études à l'étranger (2 à 6 mois, mars à septembre 2027).

<!-- Fichier provisoire : il sera complété en phase 0 (commandes, arborescence, conventions de code). -->

## Au début de chaque session

1. Lire `docs/ROADMAP.md` : plan maître, choix validés ou en attente, phase en cours, décisions ouvertes.
2. Si une phase est en cours, lire son plan détaillé dans `docs/plans/`.

## Règles d'or

- Aucun fait inventé sur Loïc. Sources de vérité : les CV dans `CV/`, puis les fichiers de `src/content/` dès la phase 1. En cas de doute, demander.
- Le contenu passe avant l'effet : identité, rôle, disponibilité, CV et contact visibles en moins de 10 secondes ; aucune animation bloquante ; `prefers-reduced-motion` respecté.
- Astro 7 est sorti après la date de connaissance de Claude : vérifier la doc officielle (docs.astro.build) avant d'utiliser une API, ne pas se fier à la mémoire.
- Ne jamais committer ni pousser sans demande explicite de Loïc.
- Tant que GitHub Pages publie depuis la branche `main` (avant la fin de la phase 0), ne pas pousser `docs/` ni `CLAUDE.md` : ils seraient publiés sur le site. `CV/` est exclu par `.gitignore` (les CV contiennent un numéro de téléphone).
- Langues : échanges et documentation en français ; code, identifiants et messages de commit en anglais ; site en anglais par défaut, français sur `/fr/`.

## Méthode

- Nouvelle phase : écrire son plan détaillé avec le skill `superpowers:writing-plans` dans `docs/plans/AAAA-MM-JJ-phase-N-<sujet>.md` (et non dans `docs/superpowers/plans/`), le faire valider par Loïc, puis l'exécuter.
- Une décision structurante = un fichier `docs/decisions/NNNN-<sujet>.md` (contexte, choix, raison).
- Vérifier visuellement (captures d'écran Playwright) avant d'annoncer qu'une tâche est terminée.
- En fin de phase : mettre à jour les cases et les décisions dans `docs/ROADMAP.md`.

## État

- Phase en cours : aucune. Le plan maître attend la validation de Loïc.
- Décision 1 (concept) en cours. Historique et retours de Loïc dans `docs/concepts.md`. Genre validé : portfolio classique et soigné, vivant, un seul moment signature ; pas de 3D, pas de jeu, ni trop technique ; vendeur pour tous (RH, business, devs, grand public). Maquette retenue : `prototypes/vitrine.html` (classique ; la carte d'embarquement y est un easter egg : avion du pied de page ou mot « voyage » ; pas de photo de Loïc ; pas de cercles dessinés). Les maquettes A (`cv.html`) et C (`depart.html`) ont été supprimées le 6 décembre (récupérables dans l'historique Git de `sandbox`). En attente : ce que représente HSBC (absent des CV), un logo de Cyclife en haute définition, le logo et l'orthographe exacte de deLACHAISE Immobilier, ce que représente Alten (absent des CV). Le travail est versionné sur la branche `sandbox` (jamais publiée). Maquettes jetables, construites en français (point d'entrée : `prototypes/index.html`, base commune dans `prototypes/assets/`). Le concept retenu remplacera ROADMAP §3.
- Le dépôt GitHub est privé et le site actuel (« Hello World ») est publié depuis la branche `main`.
