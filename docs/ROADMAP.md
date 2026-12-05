# Plan maître : portfolio loicdebuchy.com

> **Statut :** proposition du 2 décembre 2026, en attente de validation par Loïc.
> **Rôle :** document de référence du projet. Chaque session Claude commence par le lire (voir `CLAUDE.md`). Il est mis à jour à la fin de chaque phase.

**Validé par Loïc le 2 décembre :** mettre en ligne vite une V1 soignée, puis ajouter l'expérience par petites étapes ; règle des 10 secondes ; anglais par défaut, français en option ; site 100 % statique sur GitHub Pages ; contenu dans des fichiers structurés, source unique ; plan validé avant le code, petites étapes vérifiées visuellement ; documents de référence pour Claude dans le repo.

**Choix par défaut de Claude, à valider :** le concept, la direction visuelle, la stack et le découpage en phases décrits ci-dessous.

---

## 1. Objectif et public

- **Public principal :** recruteurs et responsables techniques, surtout à l'étranger, qui cherchent un stagiaire ingénieur logiciel pour 2 à 6 mois, entre mars et septembre 2027.
- **Public secondaire :** écoles, pairs, futurs employeurs. Le site doit durer au-delà du stage et suivre la carrière.
- **Ce que le site doit obtenir :** une prise de contact (email, LinkedIn) ou un téléchargement du CV.
- **Ce que le visiteur doit retenir** (proposition, décision 2) : « Un ingénieur qui comprend comment les choses marchent, du registre ARM aux systèmes qui servent 12 millions de clients, et qui construit avec soin. »

| Objectif mesurable | Cible |
|---|---|
| Identité, rôle, disponibilité, CV et contact visibles sans défiler | moins de 10 secondes, sur mobile comme sur desktop |
| Lighthouse mobile (performance, accessibilité, bonnes pratiques, SEO) | ≥ 95 partout en V1 ; performance ≥ 90 après la phase 4 |
| Core Web Vitals | LCP < 2 s, CLS < 0,05, INP < 200 ms |
| JavaScript chargé au départ | ≤ 100 Ko compressés (hors 3D chargée à la demande) |
| Accessibilité | WCAG 2.2 AA, tout utilisable au clavier |
| Ajouter ou modifier un projet | un fichier de contenu, zéro ligne de code |

**Non-objectifs (pour l'instant) :** blog, CMS, backend, site multi-pages, mur de logos de technos, barres de compétences en pourcentage.

**Anti-objectifs (des échecs, même si « ça marche ») :** un recruteur ne trouve pas le CV ou le contact ; une intro à attendre ou un défilement détourné ; un site qui rame sur téléphone ; un effet qui écrase le fond ; un fait exagéré ou inventé ; un site qu'on n'ose plus modifier.

## 2. Principes non négociables

Ces règles passent dans `CLAUDE.md` et s'appliquent à toutes les phases.

1. **Le contenu d'abord.** Tout est lisible sans animation et sans JavaScript. L'animation enrichit, elle ne conditionne jamais l'accès à l'information.
2. **Règle des 10 secondes.** Identité, rôle, disponibilité, CV et contact dès le premier écran.
3. **Un seul moment orchestré** : le tracé du hero. Ailleurs, le mouvement répond à une action du visiteur ou porte une information.
4. **`prefers-reduced-motion` respecté** : une version calme mais complète, où les dessins s'affichent directement.
5. **La performance est une fonctionnalité** : budgets vérifiés en CI ; 3D et médias lourds chargés à la demande.
6. **Une seule source de vérité** : tous les faits sur Loïc vivent dans `src/content/`. Rien n'est inventé.
7. **Tout passe par les tokens** du design system : aucune couleur, taille ou durée écrite en dur.
8. **Bilingue par construction** : aucun texte en dur dans les composants ; une traduction manquante fait échouer le build.
9. **Petites étapes vérifiées** : build, tests et captures d'écran avant de passer à la suite.

## 3. Concept créatif : « Traceur » (proposition)

> **2 décembre :** Loïc a demandé d'autres pistes, le stylo n'étant pas un sujet central pour Loïc. Six autres concepts sont proposés dans `docs/concepts.md` ; le concept choisi remplacera cette section.

**L'idée.** Un traceur à plume (*pen plotter*) est une machine qui dessine avec un vrai stylo : un chariot glisse sur un rail, pose la plume, trace, la relève, se déplace. Le site est une feuille de papier millimétré posée sous un traceur. Au chargement, la plume écrit le nom de Loïc trait par trait. Ensuite, chaque projet que le visiteur ouvre est dessiné sous ses yeux : vue éclatée, architecture, chiffres clés en cotes. Le site montre comment les choses marchent, puis les construit.

**Pourquoi ce concept.** Il vient du profil réel, pas d'une mode :
- la devise du README GitHub : « I like understanding how things work and using that knowledge to create » ;
- Quirinus, le robot programmé en assembleur qui marque les intrus… au stylo ;
- un parcours qui va du registre ARM à des systèmes servant 12 millions de clients, en passant par la 3D (OpenGL, visite virtuelle de centrales) et l'IA ;
- un traceur, c'est littéralement du code qui devient un objet tangible.

**Les moments clés.** Toute l'audace du site est là ; le reste est calme et très lisible.

| Moment | Déclencheur | Ce qu'il dit |
|---|---|---|
| La plume écrit le nom, puis entoure la disponibilité | Chargement (2,5 s maximum, interrompu au premier clic ou défilement ; le texte est déjà présent) | Signature, soin, mécanique |
| Le chariot de navigation : l'en-tête est le rail, le chariot se place au-dessus de la section courante | Défilement, clic | Où l'on se trouve |
| Les projets à tracer : la plume dessine la vue éclatée ou l'architecture, chiffres en cotes | Ouverture d'un projet | Comment c'est construit |
| Changement de plume : une plume rouge pour les marques | Pendant les tracés | Ce qui compte |
| Le mode sentinelle de Quirinus : la plume poursuit le curseur et le marque d'une croix | Bouton dans le projet Quirinus | Ce que fait vraiment le robot, avec humour |
| Le mode « inspecter » : les instructions du traceur derrière chaque dessin (phase 5) | Bouton | Le site explique comment il est fait |

**Ce qu'on s'interdit**, parce que ce sont les réflexes de la plupart des portfolios (et des pages générées par IA) :
- terminal ou faux bureau d'OS ; fond noir et accent néon ; police monospace pour les petites étiquettes ;
- fond crème, grande serif et accent terracotta ;
- sections numérotées 01/02/03 et sur-titres en capitales espacées (nos sections ne forment pas une suite) ;
- grilles de cartes identiques à coins arrondis et ombre grise ;
- apparition « fondu et glissement » sur chaque section ; flèche « → » ajoutée aux liens ;
- le plan bleu « blueprint » littéral : on garde le vocabulaire du dessin technique, sans le cliché.

**Pistes écartées.**
- « Partition » (piano, violoncelle) : belle mais plus artistique qu'ingénieure. Elle reste un clin d'œil possible dans « Off the keyboard ».
- « Trace » (le visiteur est une requête qui traverse des microservices) : parlante pour un développeur, opaque pour un recruteur RH.
- Monde 3D explorable : effort énorme et risques de performance sur mobile, incompatibles avec le calendrier.

**Validation :** un prototype jetable du hero en phase 1, pour juger sur pièce avant d'investir (décision 1).

## 4. Structure de la page

Desktop, avec le texte du site en anglais (langue par défaut) :

```text
┌──────────────────────────────────────────────────────────────────┐
│ ═══════════[▼]══════════════════════════════════════════════════ │ rail + chariot
│  Work     Projects     Skills     Education     Contact      FR  │ navigation
├──────────────────────────────────────────────────────────────────┤
│  papier millimétré, grille discrète                              │
│                                                                  │
│    Loïc Debuchy                      ← écrit à la plume          │
│                                                                  │
│    Engineering student (Computer Science and AI),                │
│    apprentice full-stack developer at Société Générale.          │
│   (Final-year internship abroad, 2 to 6 months, Mar.–Sept. 2027) │
│                                      ↑ entouré au stylo          │
│    [ Download my CV ]    [ Get in touch ]                        │
├──────────────────────────────────────────────────────────────────┤
│  Work              Société Générale, Cyclife : schémas et cotes  │
│  Projects          dessins à ouvrir, tracés à la demande         │
│  Skills            nomenclature : chaque techno, où elle a servi │
│  Education         ESIEE Paris, EPSI (major), Junior ESIEE       │
│  Off the keyboard  piano, violoncelle, marchés, Cities: Skylines │
│  Contact           email, LinkedIn, GitHub, CV                   │
├──────────────────────────────────────────────────────────────────┤
│  Cartouche : nom, date de dernière révision, langue, liens       │
└──────────────────────────────────────────────────────────────────┘
```

**Mobile :** le rail devient une fine barre en haut, avec le chariot comme indicateur de progression ; les sections passent dans un menu. Le hero tient dans le premier écran, boutons compris.

## 5. Direction visuelle et design system

### 5.1 Palette (première proposition, validée sur spécimen en phase 2)

| Nom | Hex | Rôle | Contraste sur Papier |
|---|---|---|---|
| Papier | `#F7F8F6` | Fond : un blanc neutre, pas crème | — |
| Millimétré | `#F2B08A` | Grille du papier, en lignes fines et transparentes | décoratif |
| Encre bille | `#24358F` | Texte et tracés principaux : le bleu d'un stylo bille | ≈ 10:1 |
| Graphite | `#5E6670` | Texte secondaire, traits de construction | ≈ 5,5:1 |
| Plume rouge | `#D7263D` | Marques et repères, usage rare | ≈ 4,7:1 |

Thème unique (papier) en V1. Un thème sombre reste possible en phase 5, s'il apporte quelque chose.

### 5.2 Typographie

- **Lettrage du traceur :** police Hershey à trait unique (paquet `hersheytext`, licence MIT), convertie en tracés SVG au build pour que chaque lettre se dessine comme à la plume. Elle sert au nom du hero et aux annotations des dessins, toujours doublée par le vrai texte en HTML (accessibilité, SEO).
- **Texte (titres et lecture) :** une seule famille, très lisible, au caractère technique. Trois candidates libres (OFL, disponibles sur Fontsource) à comparer sur un spécimen en phase 2 :
  - Atkinson Hyperlegible Next, choix par défaut : dessinée pour la lisibilité, variable de 200 à 800 ;
  - B612 : dessinée pour les écrans de cockpit d'Airbus, très « ingénierie », mais seulement deux graisses ;
  - IBM Plex Sans : plus sage.
- **Pas de monospace en V1.** Une mono n'arrivera qu'avec un vrai besoin d'afficher du code (mode « inspecter », phase 5).
- **Échelle :** celle de *The Elements of Typographic Style* (12, 14, 16, 18, 21, 24, 36, 48, 60, 72 px), fluide entre mobile et desktop avec `clamp()`. Lignes de 45 à 75 caractères. Casse de phrase partout, pas de capitales pour les étiquettes.

### 5.3 Mise en page

- La grille du papier est la grille de mise en page : unité de 8 px (un carreau), lignes majeures tous les 5 carreaux. Tous les espacements sont des multiples de cette unité.
- Texte aligné à gauche, non justifié ; une colonne de lecture d'environ 65 caractères. Les dessins peuvent occuper toute la largeur de la feuille.
- L'en-tête est le rail du traceur. Le pied de page est un cartouche, comme sur un plan, et porte de vraies informations : nom, date de dernière révision, langue, liens.

### 5.4 Mouvement : la physique du traceur

Les durées ne sont pas choisies au hasard : elles découlent d'une seule machine.

| Token | Valeur de départ | Sens |
|---|---|---|
| vitesse de plume | ≈ 900 px/s | tracé, plume baissée |
| vitesse de déplacement | ≈ 2 400 px/s | trajet, plume levée |
| lever ou poser la plume | 60 ms | contact avec le papier |
| changement de plume | 250 ms | passage du bleu au rouge |
| réponses d'interface | 150 ms et 300 ms | survol, ouverture, fermeture |

Durée d'un dessin = longueur des traits ÷ vitesse de plume + longueur des trajets ÷ vitesse de déplacement. Tous les dessins bougent donc comme la même machine. En mouvement réduit, chaque dessin apparaît d'un coup, sans trajet du chariot.

### 5.5 Les couches du design system

| Couche | Contenu |
|---|---|
| 1. Tokens | couleurs, typographie, espacements, épaisseurs de plume (inspirées des normes de dessin technique : 0,25, 0,35 et 0,5 mm), mouvement |
| 2. Primitives « traceur » (les éléments hors du commun) | `GridPaper` (papier), `Rail` et `Carriage` (navigation), `PlotText` (lettrage tracé), `Plot` (dessin SVG tracé), `Dimension` (cote), `Leader` (ligne de rappel et annotation), `PenCircle` (entourer au stylo), `Mark` (croix), `TitleBlock` (cartouche) |
| 3. Composants d'interface | `Button`, `Link`, `Nav`, `LanguageSwitch`, `ProjectSheet` : standards et accessibles |
| 4. Sections | `Hero`, `Work`, `Projects`, `Skills`, `Education`, `OffTheKeyboard`, `Contact` |
| Moteur | `src/plotter/` : lettrage Hershey, file de tracés, chariot synchronisé, mode réduit ; testé unitairement |

### 5.6 Documentation vivante

- Une page `/lab`, non indexée et hors sitemap, affiche tous les tokens, primitives et animations en vrai. C'est le catalogue de référence, et la page que Claude capture pour vérifier le rendu.
- `docs/design-system.md` : les règles, ce qu'il faut faire et éviter, quand utiliser chaque primitive.

## 6. Stack technique

Versions relevées le 2 décembre 2026. Le lockfile les fige ensuite.

| Besoin | Choix | Pourquoi | Écarté |
|---|---|---|---|
| Générateur | Astro 7.4 en sortie statique, TypeScript strict | HTML complet sans JavaScript par défaut, collections de contenu typées, i18n intégré, déploiement GitHub Pages officiel | Next.js (trop lourd pour une page), Vite seul (i18n, contenu et SEO à refaire) |
| Interactivité | Modules TypeScript sans framework ; un îlot React seulement si un composant le justifie | une one-page n'a pas besoin de React | — |
| Styles | CSS natif : variables (tokens), `@layer`, imbrication, `clamp()`, container queries, `oklch()` | contrôle total pour un design hors norme, aucune dépendance | Tailwind (verbeux pour de la direction artistique) |
| Animation | GSAP 3.15 : timelines, ScrollTrigger, DrawSVG, MotionPath (licence gratuite « no charge ») | séquencer des centaines de tracés avec précision ; standard du secteur | animations CSS seules (pas de séquençage fin) |
| Défilement fluide | Lenis 1.3, seulement si le prototype en montre le besoin ; désactivé en mouvement réduit | synchronise les animations liées au défilement | — |
| Lettrage tracé | `hersheytext` 2.0 (polices Hershey, MIT), converties en tracés au build | lettres à trait unique | polices classiques (contours, pas de trait unique) |
| 3D (phase 4, optionnelle) | Three.js r187, chargé à la demande | projeter une pièce 3D en traits que la plume dessine | React Three Fiber (impose React) |
| Polices de texte | Fonts API d'Astro (stable), fichiers auto-hébergés via Fontsource | performance, et aucun appel à Google Fonts (RGPD) | — |
| Contenu | YAML dans `src/content/`, schémas Zod (`astro/zod`) | source unique, validée au build | CMS |
| i18n | Routage i18n d'Astro : `/` en anglais, `/fr/` en français | URL propres, `hreflang` | traduction côté navigateur (mauvais référencement) |
| Tests | Vitest (logique), Playwright 1.65 (parcours et captures), axe (accessibilité), Lighthouse CI (budgets) | garde-fous automatiques | — |
| Déploiement | GitHub Actions (`withastro/action@v6`) vers GitHub Pages, domaine loicdebuchy.com | build et mise en ligne à chaque fusion sur `main` | publication depuis la branche (mode actuel) |
| Paquets | npm | déjà installé | pnpm |

**Points d'attention vérifiés dans la doc officielle d'Astro (2 décembre 2026) :**
- Astro 7 est sorti après la date de connaissance de Claude : relire la doc avant chaque API, ne jamais se fier à la mémoire.
- Collections : fichier `src/content.config.ts`, loaders `glob()` et `file()` importés de `astro/loaders`, `z` de `astro/zod` (Zod 4), liens entre collections avec `reference()`.
- i18n : `locales: ['en', 'fr']`, `defaultLocale: 'en'`, `routing.prefixDefaultLocale: false` ; liens avec `getRelativeLocaleUrl()`.
- Polices : `fonts: [{ provider: fontProviders.fontsource(), name, cssVariable }]` dans la config, puis `<Font cssVariable="…" preload />` dans le `<head>`.
- Compilateur Rust d'Astro 7 : une balise non fermée fait échouer le build. Le mode `compressHTML: 'jsx'`, actif par défaut, supprime les espaces entre éléments en ligne : ajouter `{" "}` quand on en veut un.
- Déploiement : `site: 'https://loicdebuchy.com'` sans `base`, fichier `public/CNAME`, lockfile commité, et dans GitHub Settings → Pages, Source = GitHub Actions.
- Node : Astro 7.4 demande Node 22.23.4 ou plus ; le PC de Loïc a la 22.23.5 et l'action utilise Node 24 par défaut. Aligner les deux en phase 0.

## 7. Contenu

- **Source de vérité :** `src/content/`, en YAML, une collection par type : `profile` (identité, rôle, disponibilité, liens), `experience`, `projects`, `education`, `skills`, `interests`. Les textes courts sont traduits côte à côte (`title: { en: …, fr: … }`), et le schéma refuse une traduction manquante.
- **Mise en avant (proposition) :**
  1. Société Générale : plateforme de test de plus de 100 services de sécurité ; règles d'envoi du code d'authentification en production pour 12 millions de clients ; un tiers d'appels en moins sur un flux critique.
  2. Agent LLM maître du jeu : le projet IA le plus fort (13 outils, RAG hors ligne, traces, évaluation).
  3. Quirinus : mémorable, et preuve de maîtrise bas niveau.
  4. Cyclife (groupe EDF) : 3D et gros volumes (plusieurs téraoctets de scans).
  5. Nicechat : full-stack en solo en une semaine, avec déploiement continu.
  6. En liste courte : jeu de game jam, Dawn Sector (shaders), autres dépôts publics.
- **Confidentialité :** rien d'interne pour Société Générale et Cyclife, ni nom de système ni capture ; uniquement des schémas génériques, à faire valider (décision 5).
- **Médias à fournir (action Loïc) :** photos ou vidéo de Quirinus, captures des projets publics, éventuellement une trace anonymisée de l'agent LLM.
- **Rédaction :** précise, concrète, chiffrée, avec une touche d'humour quand le sujet s'y prête. Claude rédige en anglais et en français, Loïc valide chaque fait. Relecture par un anglophone conseillée avant le lancement.

## 8. Qualité

- **Accessibilité :** WCAG 2.2 AA ; focus bien visible (dessiné comme un repère au stylo) ; lien d'évitement ; repères de navigation ; `lang` et `hreflang` ; aucune information portée seulement par le mouvement ou la couleur ; dessins marqués `aria-hidden` et doublés par du texte.
- **Performance :** budgets du §1 ; polices auto-hébergées, seules les polices critiques préchargées ; images AVIF ou WebP responsives (`astro:assets`) ; JavaScript découpé par composant ; 3D chargée seulement quand on la demande.
- **Référencement et partage :** titre et description par langue ; image Open Graph générée (une planche au nom de Loïc) ; JSON-LD `Person` (poste, école, liens LinkedIn et GitHub) ; sitemap ; `robots.txt` ; `hreflang` ; URL canonique ; page 404 dans le concept.
- **Résilience :** lisible sans JavaScript (les dessins s'affichent terminés) ; feuille de style d'impression propre.
- **Vie privée :** pas de cookie, donc pas de bandeau ; email protégé des robots ; pas de numéro de téléphone public (décision 3).

## 9. Méthode de travail avec Claude Code

**Deux mémoires.**
- *Mémoire du projet*, dans le repo, versionnée : `CLAUDE.md`, `docs/`, `.claude/`. C'est la vérité du projet.
- *Mémoire automatique de Claude*, sur le PC de Loïc (`~/.claude/projects/…/memory/`) : les notes de Claude sur la façon de travailler de Loïc. Consultable et modifiable avec `/memory`.

**Les fichiers pour Claude.**

| Fichier | Rôle | Chargé |
|---|---|---|
| `CLAUDE.md` | mission, règles d'or, commandes, où trouver quoi (moins de 200 lignes) | à chaque session |
| `docs/ROADMAP.md` | ce plan et l'avancement | en début de session |
| `docs/plans/AAAA-MM-JJ-phase-N-<sujet>.md` | plan détaillé de la phase en cours | pendant la phase |
| `docs/decisions/NNNN-<sujet>.md` | une décision par fichier : contexte, choix, raison | à la demande |
| `docs/design-system.md` | règles visuelles | à la demande |
| `.claude/rules/*.md` avec `paths:` | règles ciblées : contenu, styles, animation | seulement quand Claude touche les fichiers concernés |
| `.claude/skills/<nom>/SKILL.md` | procédures réutilisables : `/add-project`, `/visual-check` | quand on les appelle |
| `.claude/settings.json` | hook : Prettier après chaque modification de fichier | automatiquement |

**La boucle de chaque phase.**
1. Claude relit ce plan et écrit le plan détaillé de la phase dans `docs/plans/`. Loïc le valide.
2. Travail sur une branche dédiée, tâche par tâche, avec des commits fréquents.
3. Après chaque tâche : build, tests, et captures d'écran que Claude regarde (desktop et mobile, anglais et français, mouvement réduit).
4. En fin de phase : Lighthouse et axe, revue de code (`/code-review`), test de Loïc sur son téléphone, puis fusion sur `main`, ce qui met le site en ligne.
5. Claude met à jour ce plan : cases cochées, décisions prises.

**Bonnes habitudes.**
- Une session, un objectif. `/clear` entre deux sujets : la mémoire vit dans les fichiers, pas dans la conversation.
- Le mode plan de Claude Code permet d'explorer et de préparer sans rien modifier.
- `/context` montre ce qui occupe la mémoire de travail de Claude.
- Demander des captures plutôt que des descriptions.
- Ne jamais valider un fait sur Loïc qui n'a pas été relu.

## 10. Phases et jalons

Les dates sont des cibles indicatives, à ajuster selon le rythme de l'alternance et des cours.

### Phase 0 : Fondations (cible : 6 décembre)

Objectif : remplacer « Hello World » par une carte de visite propre, posée sur les fondations définitives.

- [ ] Projet Astro 7 en TypeScript strict, Prettier et ESLint, npm, version de Node alignée avec la CI
- [ ] Déploiement par GitHub Actions, `public/CNAME`, `site: 'https://loicdebuchy.com'`
- [ ] Action Loïc : GitHub → Settings → Pages → Source « GitHub Actions »
- [ ] Carte de visite en anglais (`/`) et en français (`/fr/`) : nom, rôle, disponibilité, LinkedIn, GitHub, email, CV
- [ ] `CLAUDE.md` complet, hook Prettier, `docs/decisions/0001-stack.md`
- [ ] `.gitignore` ; sort du dossier `CV/` et de l'ancien favicon

Terminé quand : une fusion sur `main` met le site en ligne toute seule ; `/` et `/fr/` affichent la carte ; ni `docs/` ni les CV sources ne sont publiés.

### Phase 1 : Contenu et concept (cible : 10 décembre)

- [ ] Schémas des collections, avec les champs traduits
- [ ] Contenu extrait des CV et réécrit pour le web ; Loïc relit chaque fait dans les deux langues
- [ ] Décisions 2, 5, 6 et 7 tranchées
- [ ] Prototype jetable du hero « Traceur » (nom tracé, chariot, papier millimétré) ; décision 1
- [ ] Action Loïc : rassembler les médias

Terminé quand : le contenu est validé ligne à ligne et le concept choisi.

### Phase 2 : Design system (cible : 14 décembre)

- [ ] Tokens : couleurs, typographie (spécimen comparatif puis choix), espacements, épaisseurs de plume, mouvement
- [ ] Moteur du traceur : lettrage Hershey vers tracés, file de tracés, chariot synchronisé, mode réduit ; tests unitaires sur le calcul des durées et des trajets
- [ ] Primitives « traceur » et composants d'interface du §5.5
- [ ] Page `/lab`, `docs/design-system.md`, nouveau favicon tiré de l'identité

Terminé quand : tout s'affiche juste sur `/lab`, sur desktop et sur mobile ; contrastes AA vérifiés.

### Phase 3 : V1 one-page (cible : 21 décembre), jalon A : V1 en ligne avant Noël

- [ ] Les sections du §4, en anglais et en français
- [ ] Moment signature du hero, chariot de navigation, projets ouvrables (dessins simples)
- [ ] Référencement et partage complets (§8)
- [ ] CI qualité : Playwright, axe, Lighthouse avec budgets
- [ ] Mesure d'audience sans cookie ; CV téléchargeables
- [ ] Test des 5 secondes : montrer le site 5 secondes à 2 ou 3 personnes, dont une non technique, et leur demander ce qu'elles ont retenu

Terminé quand : budgets tenus, zéro violation axe, test réussi sur le téléphone de Loïc, lien prêt pour LinkedIn et les candidatures.

### Phase 4 : L'expérience (cible : fin janvier 2027), jalon B

- [ ] Vues éclatées tracées à l'ouverture : agent LLM, Quirinus, Nicechat, plateforme de test (Société Générale), visite virtuelle (Cyclife)
- [ ] Cotes animées des chiffres clés, changement de plume
- [ ] Mode sentinelle de Quirinus
- [ ] Rejeu d'une vraie trace de l'agent LLM (si décision 6)
- [ ] Optionnel : une pièce 3D projetée en traits (Three.js, à la demande)

Terminé quand : 60 images par seconde sur un portable moyen, budgets tenus, mode réduit complet.

### Phase 5 : Finitions (cible : fin février 2027), jalon C

- [ ] Mode « inspecter » (instructions du traceur derrière chaque dessin)
- [ ] Micro-interactions ; sons de piano ou de violoncelle, seulement à la demande du visiteur (optionnel)
- [ ] Thème sombre (optionnel)
- [ ] Tests sur Chrome, Firefox et Safari iOS ; relecture complète en anglais et en français
- [ ] Diffusion : LinkedIn, README GitHub, signature email, CV

### Phase 6 : Vie du site (continu)

- Ajouter un projet avec `/add-project` : environ 15 minutes.
- Revue chaque trimestre : disponibilité, expériences, CV.
- Après le stage : passer le statut à « ouvert à un CDI », un seul champ à changer.
- Dépendances : Dependabot, une fois par mois.
- Option : générer les CV PDF depuis le même contenu, pour une seule mise à jour du site et du CV.

## 11. Décisions ouvertes

| # | Décision | Recommandation de Claude | Quand |
|---|---|---|---|
| 1 | Le concept : Traceur ou une piste de `docs/concepts.md` | choisir sur pièces : Claude recommande « Toute la pile », puis un prototype jetable | phase 1 |
| 2 | La phrase à retenir (§1) | partir de la proposition et la corriger | phase 1 |
| 3 | CV public avec ou sans numéro de téléphone | sans : l'email et LinkedIn suffisent, et le numéro échappe aux robots | phase 0 |
| 4 | Repo public ou privé | public au lancement de la V1 : un repo propre est une pièce du portfolio, et le site ne dépend plus d'un plan GitHub payant | avant le jalon A |
| 5 | Ce qui est montrable de Société Générale et de Cyclife | schémas génériques, aucun nom interne ni capture ; vérifier avec les managers | phase 1 |
| 6 | Agent LLM : code public, démo ou rejeu d'une trace | rejeu d'une vraie trace anonymisée, si l'équipe est d'accord | phase 1 |
| 7 | Photo de Loïc | pas de photo en V1 (les usages varient selon les pays) ; option : un portrait dessiné par le traceur | phase 1 |
| 8 | Mesure d'audience | GoatCounter : sans cookie, donc sans bandeau | phase 3 |
| 9 | Email au nom de domaine (contact@loicdebuchy.com) | optionnel, plus professionnel qu'une adresse Gmail | phase 5 |

## 12. Risques et parades

| Risque | Parade |
|---|---|
| Projet trop ambitieux, jamais fini | des jalons qui mettent chacun quelque chose en ligne ; la V1 avant l'expérience |
| L'effet écrase le fond | règle des 10 secondes ; test des 5 secondes |
| Performance dégradée | budgets vérifiés en CI ; 3D chargée à la demande |
| Incohérences ou faits inventés d'une session à l'autre | `CLAUDE.md`, ce plan, contenu typé, captures vérifiées |
| Docs ou CV publiés par erreur | passer au déploiement par GitHub Actions en phase 0 : seul le site construit est publié |
| Fin du plan GitHub payant (Pages sur repo privé) | repo public (décision 4) ou autre hébergeur statique |
| Confidentialité vis-à-vis des employeurs | décision 5 ; relecture avant chaque publication |
| Qualité de l'anglais | Claude rédige, Loïc relit, un anglophone relit avant le lancement |
| API d'Astro 7 mal connues de Claude | doc officielle relue avant chaque usage ; versions figées par le lockfile |

## 13. Arborescence cible

```text
ldebuchy.github.io/
├── CLAUDE.md
├── README.md
├── astro.config.ts
├── package.json, package-lock.json
├── docs/
│   ├── ROADMAP.md            ce plan
│   ├── concepts.md           pistes de concept (décision 1)
│   ├── design-system.md
│   ├── plans/                un plan détaillé par phase
│   └── decisions/            une décision par fichier
├── .claude/
│   ├── settings.json         hook Prettier
│   ├── rules/                content.md, styles.md, motion.md
│   └── skills/               add-project/, visual-check/
├── .github/workflows/        deploy.yml, quality.yml
├── public/                   CNAME, favicon.svg, cv/, robots.txt
├── src/
│   ├── content.config.ts     schémas des collections
│   ├── content/              profile.yaml, experience/, projects/, education/, skills.yaml, interests.yaml
│   ├── i18n/                 textes d'interface en anglais et en français
│   ├── styles/               tokens.css, base.css
│   ├── plotter/              moteur du traceur, lettrage Hershey, tests
│   ├── components/
│   │   ├── primitives/       GridPaper, Rail, PlotText, Dimension, TitleBlock…
│   │   ├── ui/               Button, Nav, LanguageSwitch…
│   │   └── sections/         Hero, Work, Projects, Skills…
│   ├── layouts/              Base.astro
│   └── pages/                index.astro, fr/index.astro, lab.astro, 404.astro
└── tests/                    e2e/, visual/
```
