# Concepts créatifs (décision 1)

> **Statut :** propositions du 2 décembre 2026, en attente du choix de Loïc. Le concept retenu remplacera la section 3 de `docs/ROADMAP.md` ; les autres resteront ici comme pistes écartées.
> **Contexte :** « Traceur » (ROADMAP §3) plaisait, mais le stylo n'est pas un sujet central pour Loïc, et le GitHub ne reflète qu'une partie du profil. Ces pistes partent donc d'abord du CV.

Tous les concepts respectent les principes du ROADMAP (§2) : contenu lisible sans animation, règle des 10 secondes, un seul moment orchestré, mouvement réduit respecté. La stack (§6) convient à tous ; seules la part de 3D et la part de calcul au build changent. Dans les croquis, le texte du site est en anglais (langue par défaut).

## Comparatif

Notes de Claude, de ★ à ★★★.

| Concept | Ce qu'il met en avant | Effet waouh | Clarté pour un recruteur | Effort | Grandit avec la carrière |
|---|---|---|---|---|---|
| 1. Toute la pile | full-stack, jusqu'au bas niveau | ★★★ | ★★★ | élevé | ★★★ |
| 2. Signal / Bruit | rigueur, données, recherche | ★★ | ★★★ | moyen | ★★★ |
| 3. Espace latent | IA | ★★★ | ★★ | moyen à élevé | ★★★ |
| 4. Réseau | vision d'ensemble, systèmes | ★★ | ★★★ | moyen | ★★ |
| 5. Récital | personnalité | ★★ | ★★★ | faible à moyen | ★★ |
| 6. Vue éclatée | conception, ingénierie | ★★★ | ★★ | moyen à élevé | ★★ |
| Traceur (ROADMAP §3) | soin, mécanique | ★★ | ★★★ | moyen | ★★ |

**Pour choisir**, trois questions :
1. Quel poste viser en priorité ? Full-stack ou backend : 1 ou 4. IA : 3. Profil polyvalent : 2.
2. Quelle image laisser ? Profondeur technique : 1 ou 6. Rigueur : 2. Personnalité : 5.
3. Combien de temps investir dans l'expérience avant février ? Voir la colonne « Effort ».

## 1. Toute la pile : « Full-stack, all the way down »

**L'idée.** Le site est une coupe verticale d'un système informatique. En haut, une interface impeccable. En défilant, on descend couche par couche : interface, API, services, données, infrastructure, système, assembleur, silicium. Chaque couche accueille ce que Loïc y a fait, et le style du site change avec la profondeur, comme si le site perdait ses propres couches à mesure qu'on descend.

**Pourquoi ce concept.** Full-stack chez Société Générale (React et TypeScript, Spring Boot, MongoDB, Docker et Kubernetes), Quirinus programmé en assembleur ARM sans aucune bibliothèque, 3D en C++ et OpenGL. Peu de profils couvrent toute la pile : c'est l'argument le plus rare du profil.

**Moments forts.**
- Une jauge de profondeur sur le côté, qui sert aussi de navigation. Ici, la numérotation a un sens : les couches sont ordonnées.
- À la couche API, le hero réapparaît sous la forme de la donnée JSON qui l'alimente. Le site expose réellement une petite API statique (`/api/profile.json`), générée au build à partir du contenu.
- À la couche assembleur, le vrai code source de Quirinus défile instruction par instruction, avec les registres qui changent (simulation scénarisée).
- Tout en bas, le contact est une « interruption » qui renvoie le visiteur à la surface.

**Ambiance.** Du blanc net d'une interface moderne en haut jusqu'aux tons métal, cuivre et silicium en bas. La typographie se « déshabille » en descendant ; la police à chasse fixe n'apparaît qu'aux couches où l'on montre du code.

**Le recruteur pressé.** La première couche est un hero classique et soigné : nom, rôle, disponibilité, CV, contact.

**Prix et risques.** Effort élevé : une identité par couche, à garder cohérente grâce à un système commun (tokens par couche). Très bon pour la durée : chaque nouvelle compétence trouve sa couche.

```text
 profondeur
 ┃ 1 Interface ◀       Loïc Debuchy
 ┃ 2 API               Engineering student (Computer Science and AI)
 ┃ 3 Services          Final-year internship abroad, Mar.–Sept. 2027
 ┃ 4 Données           [ Download my CV ]   [ Get in touch ]
 ┃ 5 Infrastructure
 ┃ 6 Système           En défilant, la page perd ses couches :
 ┃ 7 Assembleur        à la couche API, ce même profil en JSON ;
 ┃ 8 Silicium          à la couche assembleur, le code de Quirinus.
```

## 2. Signal / Bruit : « Signal from noise »

**L'idée.** À l'ouverture, l'écran se remplit d'un flot de données : lignes de logs, événements, horodatages, des milliers par seconde. Un filtre s'applique, le bruit s'efface, seul le signal reste : Loïc. Ensuite, c'est le visiteur qui filtre : il choisit une techno ou un domaine, et la page met en avant ce qui correspond.

**Pourquoi ce concept.** Chez Société Générale, Loïc extrait les logs de chaque requête parmi des millions d'événements par seconde, et c'est en croisant logs, code et interactions qu'a été trouvé l'appel redondant (un tiers d'appels en moins). Dans l'agent LLM, le RAG trie les documents pertinents avec un seuil anti-hallucination. Trouver le signal dans le bruit, c'est le métier de Loïc ; c'est aussi celui du recruteur qui lit des CV.

**Moments forts.**
- Le flot de données qui se cristallise en nom et en rôle, une seule fois, au chargement. Les lignes de bruit sont des événements des propres projets de Loïc.
- Des filtres (Java, IA, bas niveau, 3D…) : la page se réorganise et surligne ce qui correspond, comme une recherche dans des logs.
- Taper n'importe où filtre la page en direct, comme un `grep`.

**Ambiance.** Papier blanc, bruit gris très fin, signal en encre profonde, surlignage façon résultat de recherche. Pas d'écran noir façon « Matrix ».

**Le recruteur pressé.** Au bout d'une seconde, la page est propre ; les filtres répondent directement à une question comme « Spring Boot ? ».

**Prix et risques.** Effort moyen : rendu du flot en canvas, filtres sur le contenu. Le flot doit rester court, et léger sur mobile. Très bon pour la durée : les filtres s'enrichissent avec la carrière.

```text
 à 0 s : le bruit                         à 1 s : le signal
 08:14:02.118 quirinus  patrol            Loïc Debuchy
 08:14:02.119 nicechat  message sent      Engineering student (Computer Science and AI)
 08:14:02.119 agent     turn ok           Final-year internship abroad, Mar.–Sept. 2027
 08:14:02.121 ci        deploy ok         [ Download my CV ]   [ Get in touch ]
 … des milliers de lignes par seconde …

 Filtres : [ Java ]  [ IA ]  [ Bas niveau ]  [ 3D ]  [ Tout ]
```

## 3. Espace latent : « Everything I've built, mapped by meaning »

**L'idée.** En IA, un espace latent place les choses qui se ressemblent près les unes des autres. Le hero est une carte de tout ce que Loïc a fait (expériences, projets, cours, compétences, passions), positionné par le sens : les grappes « backend », « IA », « bas niveau », « 3D », « musique » apparaissent d'elles-mêmes. Un champ « Ask about my work » interroge la carte : les points pertinents s'allument et la réponse cite ses sources. Sous un certain score, le site répond qu'il n'a pas de source fiable plutôt que d'inventer.

**Pourquoi ce concept.** C'est le projet actuel de Loïc, transposé au parcours : RAG hors ligne, BM25 comparé aux embeddings, seuil anti-hallucination, évaluation. Et c'est la spécialité du diplôme (IA, deep learning, NLP).

**Moments forts.**
- Au chargement, les points partent du désordre et convergent en grappes : la carte « apprend » sous les yeux du visiteur. Les positions sont calculées au build ; la convergence est rejouée à l'écran.
- La recherche tourne entièrement dans le navigateur, sans serveur : BM25 instantané, et recherche sémantique (petit modèle d'embeddings) chargée seulement si on la demande.
- Chaque nouveau projet est placé automatiquement au build : la carte grandit avec la carrière.

**Ambiance.** Une figure scientifique sur fond clair : points à l'encre, courbes de niveau autour des grappes, légendes sobres. Pas de ciel étoilé sur fond noir.

**Le recruteur pressé.** Nom, rôle et boutons restent en haut ; la carte est un bonus ; le contenu classique suit juste en dessous ; la recherche répond aux questions précises.

**Prix et risques.** Effort moyen à élevé : calcul des embeddings au build, projection en 2D, moteur de recherche. La carte peut dérouter un recruteur non technique, donc le contenu classique doit rester à un défilement. Le code est lui-même une pièce du portfolio.

```text
 Loïc Debuchy, engineering student (Computer Science and AI)    [ CV ]  [ Contact ]

        backend                                   IA
     ·  ● Société Générale  ·                · ● Agent LLM ·
        ·  ● Nicechat                           ·  ● NLP
                        3D  ● Cyclife
  bas niveau                                        musique
    ● Quirinus  ·                                 · ● violoncelle

 Ask about my work : microservices ?
 → Société Générale, microservices d'authentification    source : expérience
```

## 4. Réseau : « Next stop: your team »

**L'idée.** Le parcours dessiné comme un plan de métro. Chaque ligne est un domaine (backend, front, IA, 3D, bas niveau), chaque station une expérience, un projet ou une école ; les correspondances montrent où les domaines se croisent. En défilant, une rame parcourt le plan et s'arrête à chaque station. La ligne principale se prolonge en pointillés jusqu'à « Prochain arrêt : votre équipe, mars 2027 ».

**Pourquoi ce concept.** Les microservices que Loïc fait dialoguer chez Société Générale forment déjà un réseau ; Loïc reconstruit Manhattan dans Cities: Skylines II, un jeu où l'on conçoit les réseaux de transport d'une ville ; et un stage à l'étranger est littéralement une correspondance.

**Moments forts.**
- Le plan se trace ligne par ligne au chargement.
- La rame avance au défilement ; cliquer une station y emmène.
- Afficher une seule ligne (« la ligne IA ») pour voir tout ce qui la concerne.

**Ambiance.** Cartographie de transport : angles à 45°, stations rondes, une couleur par ligne, signalétique très lisible sur fond blanc.

**Le recruteur pressé.** Un plan se lit d'un coup d'œil : c'est la forme la plus claire des six.

**Prix et risques.** Effort moyen : le plan se dessine sur une grille décrite dans le contenu (chaque station a ses coordonnées). Des CV « plan de métro » existent en image fixe ; la version vivante et parcourable est bien plus rare, mais l'idée reste moins inédite que les autres.

```text
 Front      ━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
                                       ◆ Société Générale ━━┅┅┅┅┅┅┅┅┅● Next stop:
 Backend    ━━━━●━━━━━━━━━━━━●━━━━━━━━━┛                               your team, March 2027
              EPSI        Nicechat
 IA         ━━━━━━━━━━━━━━━━━━━━━━━━━━◆━━━━━━━━━━━━━━━━━━●
                                    ESIEE              Agent LLM
 3D         ━━━━●━━━━━━━━━━━━━━━━━━━━━┛
             Cyclife
 Bas niveau ━━━━━━━━━━━━━━━━━━●
                           Quirinus
 ◆ correspondance          la rame avance au défilement
```

## 5. Récital : « An engineer, in four movements »

**L'idée.** Le site est le programme d'un concert dont Loïc est l'interprète. Chaque expérience est un mouvement, avec son tempo et ses dates, et des titres qui jouent le jeu (« Quirinus, scherzo for solo assembly » ; « LLM agent, fugue in thirteen voices », pour ses 13 outils). Dans le hero, quatre cordes de violoncelle traversent l'écran : le curseur les pince, elles vibrent, avec le son si le visiteur l'active. Les séparateurs entre sections sont aussi des cordes.

**Pourquoi ce concept.** Le piano et le violoncelle (centres d'intérêt du CV), et ce qu'ils disent : la rigueur et la pratique quotidienne d'un musicien, appliquées au code. C'est le concept qui rend Loïc le plus mémorable comme personne.

**Moments forts.**
- Les cordes qui vibrent sous le curseur (simulation physique, pizzicato en option).
- Un clavier de piano comme navigation : chaque touche est une section, et parcourir le site dans l'ordre joue une phrase musicale.
- Un métronome qui règle le tempo des animations.

**Ambiance.** Une affiche de concert contemporaine plutôt qu'un programme de théâtre ancien : grotesque grasse, grands aplats de couleur, notation musicale en filigrane.

**Le recruteur pressé.** Un programme de concert se lit comme une liste claire de titres et de dates, et on se souvient de « l'ingénieur violoncelliste ».

**Prix et risques.** Effort faible à moyen. C'est le concept le plus humain, mais le moins démonstratif techniquement, même si la physique et l'audio sont du vrai code. Le son doit rester strictement optionnel.

```text
 Loïc Debuchy                                              Season 2027
 An engineer, in four movements
 ───────────────────────────────────────────────────── do    cordes à pincer
 ───────────────────────────────────────────────────── sol   avec le curseur
 ───────────────────────────────────────────────────── ré
 ───────────────────────────────────────────────────── la
 I.   Société Générale   allegro con brio                 2024 – today
 II.  Cyclife            andante                          2023, 2024
 III. Quirinus           scherzo for solo assembly        2025
 IV.  LLM agent          fugue in thirteen voices         2026 – today
 Final-year internship abroad, Mar.–Sept. 2027    [ Download my CV ]  [ Get in touch ]
```

## 6. Vue éclatée : « How it's built » (Traceur, sans le stylo)

**L'idée.** Ce qui plaisait dans Traceur, sans la plume. Le hero montre un objet compact et soigné, un module « LD-2027 » (le numéro de modèle est l'année de disponibilité). En défilant, il se démonte en pièces, chacune reliée à une annotation : interfaces (React, TypeScript), unité IA (agent LLM), module d'authentification (Société Générale), moteur 3D (Cyclife), contrôleur bas niveau (Quirinus). Cliquer une pièce l'éclate à son tour pour montrer son architecture. Le parcours devient une notice de montage en étapes, dans l'ordre chronologique, jusqu'à la dernière : « insérer dans votre équipe ».

**Pourquoi ce concept.** La devise « comprendre comment les choses marchent pour créer » ; la conception complète de Quirinus (concept, logique, ajouts matériels) ; la 3D.

**Moments forts.**
- Le démontage au défilement, en 3D isométrique.
- Le zoom dans une pièce pour voir son architecture.
- Une section « dépannage » qui répond aux questions pratiques des recruteurs : dates, durée, langues, télétravail.

**Ambiance.** Illustration technique isométrique au trait, fond clair, une seule couleur de repère, typographie de notice d'ingénierie.

**Le recruteur pressé.** Les annotations portent l'information ; la section « dépannage » répond aux questions pratiques.

**Prix et risques.** Effort moyen à élevé : un bel objet 3D ou isométrique demande un vrai travail de dessin. Bon pour la durée : de nouveaux modules s'ajoutent.

```text
                 ┌───────────┐ ── interfaces (React, TypeScript)
                 └───────────┘
              ┌─────────────────┐ ── unité IA (agent LLM)
              └─────────────────┘
           ┌───────────────────────┐ ── authentification (Société Générale)
           └───────────────────────┘
              ┌─────────────────┐ ── moteur 3D (Cyclife)
              └─────────────────┘
                 ┌───────────┐ ── contrôleur bas niveau (Quirinus)
                 └───────────┘
 Loïc Debuchy, model LD-2027        Final-year internship abroad, Mar.–Sept. 2027
 [ Download my CV ]   [ Get in touch ]       au défilement, le module se démonte
```

## En réserve

- **Nuage de points.** Le hero est un scan 3D, comme à Cyclife, dont les points se réorganisent au défilement pour former chaque projet. Le plus spectaculaire, mais lourd sur mobile et coûteux à produire. Il ferait un bon moment ponctuel dans un autre concept, par exemple la couche « 3D » de Toute la pile.
- **Départs.** Un tableau d'affichage d'aéroport à palettes, pour un stage à l'étranger. Efficace, mais lié à ce moment de la carrière plutôt qu'au profil.

## Deux bonus compatibles avec tous les concepts

- **Accueil personnalisé par candidature.** Un lien comme `loicdebuchy.com/?for=Acme&focus=backend` salue l'entreprise et met en avant ce qui la concerne. Le nom et l'accent sont portés par le lien lui-même : rien n'est stocké sur le site, donc la liste des candidatures reste privée.
- **« Ask about my work ».** La recherche sourcée de l'Espace latent, avec son seuil « pas de source fiable », peut vivre dans n'importe quel concept en version légère (BM25 seul).

## Recommandation de Claude

**Toute la pile** : c'est l'argument le plus rare du profil (de React aux registres ARM), il se comprend sans explication (on descend), et chaque section y trouve une place naturelle. **Espace latent** si la priorité va aux postes orientés IA. Dans les deux cas, les deux bonus s'ajoutent.

---

# Deuxième série (2 décembre, après les maquettes)

## Ce que les maquettes ont appris

- **Traceur : écarté** par Loïc après test de la maquette (`prototypes/traceur.html`).
- **Toute la pile : retenue comme direction d'expérience.** C'est le type d'expérience recherché : un parcours au défilement où le site se transforme et montre de vrais systèmes. En revanche, **la typographie (Recursive) et les couleurs (dégradé gris-bleu ardoise) ne plaisent pas** : à refaire quel que soit le concept final.
- **L'immeuble : maquette construite le 2 décembre** (`prototypes/immeuble.html`), à la demande de Loïc, en attente de son avis. Habillage choisi pour répondre au retour sur Toute la pile : ciel qui suit l'heure de la journée, structure anthracite en coupe d'architecte, jaune `#FDC200` du site de 2023 comme accent, Hanken Grotesk.
- **Sources consultées pour cette série :** CV, GitHub (README de profil, dépôts épinglés : Quirinus, nicechat, office-day, RapizzSoft ; README d'office-day, nicechat, niceforms, french-gas-station), ancien site de 2023 (`okiushi.github.io` : fond noir, accent jaune, devise « J'explore > je connecte > je crée »). LinkedIn n'a pas pu être lu (blocage anti-robots).

## Comparatif de la deuxième série

Notes de Claude, de ★ à ★★★.

| Concept | Ce qu'il met en avant | Effet waouh | Clarté pour un recruteur | Effort | Proche de Toute la pile |
|---|---|---|---|---|---|
| A. Trace | rigueur, systèmes, mesures réelles | ★★★ | ★★ | moyen | ★★★ |
| B. L'immeuble | chaleur, jeu, équipe | ★★★ | ★★★ | élevé | ★★ |
| C. Ordres de grandeur | impact chiffré, du bas niveau à l'échelle | ★★★ | ★★★ | moyen à élevé | ★★★ |
| D. Le maître du jeu | IA, transparence | ★★ | ★★ | moyen | ★ |
| E. Visite | 3D, graphisme | ★★★ | ★★ | élevé | ★★ |

## A. Trace : « Your visit, traced »

**L'idée.** Le site s'ouvre sur la vraie trace de la visite : une cascade de mesures prises dans le navigateur du visiteur (résolution DNS, connexion, TLS, réponse du serveur, téléchargement, rendu), avec la durée totale. En défilant, la trace continue au-delà du réseau : chaque nouvelle mesure se déplie en section (authentification forte chez Société Générale, microservices, logs filtrés, tours de l'agent LLM, données de Cyclife). La cascade, fixée en haut, sert de navigation et de progression. À la fin, la réponse revient : « 200 OK », et le contact.

**Pourquoi ce concept.** Le quotidien de Loïc, ce sont des flux d'authentification et des logs filtrés parmi des millions d'événements par seconde ; c'est dans un flux de milliers de requêtes par seconde qu'a été trouvé l'appel redondant ; et chaque tour de l'agent LLM est tracé en JSONL pour être évalué. Le concept montre un ingénieur qui mesure avant de conclure.

**Moments forts.**
- La première seconde : « This page took 143 ms to reach you. Here is where the time went. » Des mesures réelles, différentes pour chaque visiteur (API Navigation Timing du navigateur).
- Les mesures qui se déplient en sections au défilement ; survoler une barre montre ses attributs, comme dans un outil d'observabilité.
- Le rejeu d'un tour de l'agent LLM : appels d'outils, résultats JSON, validation par le moteur (simulé, mais fidèle à l'architecture du projet).

**Ambiance.** Un outil d'observabilité épuré sur fond clair, une couleur par type de mesure, des chiffres tabulaires. Typographie : Schibsted Grotesk (grotesque nette, héritée de la presse) et Martian Mono pour les durées et attributs.

**Prix et risques.** Effort moyen. Les mesures réelles donnent une crédibilité immédiate ; le risque est de rester abstrait pour un recruteur non technique, donc chaque section garde un titre en langage courant.

```text
 Loïc Debuchy                                         [ CV ]  [ Contact ]
 This page took 143 ms to reach you. Here is where the time went.
 dns        ██ 12 ms
 connect      ███ 18 ms
 tls             ████ 24 ms
 server              ███████ 41 ms
 render                     ███████ 39 ms
 ─ en défilant, la trace continue ─
 auth.strong              ██████████  Société Générale
 agent.turn                         ██████  LLM game master
```

## B. L'immeuble : « Take the elevator »

**L'idée.** Le site est un immeuble vu en coupe, comme une maison de poupée. Le défilement fait monter l'ascenseur et, à chaque étage, les portes s'ouvrent sur une scène vivante : l'accueil (qui, disponibilité, CV), l'open space de l'équipe d'authentification (Société Générale), la salle 3D (Cyclife), le labo (agent LLM), l'atelier (Quirinus qui patrouille), le studio (piano et violoncelle), et le toit avec la ligne d'horizon de Manhattan et le contact. L'afficheur de l'ascenseur indique l'étage et sert de menu.

**Pourquoi ce concept.** office-day, le jeu narratif fait à quatre où l'on prend l'ascenseur entre les étages d'un bureau, avec un contenu piloté par des fichiers JSON et un bilinguisme testé. C'est un parcours vertical comme Toute la pile, mais habité.

**Moments forts.** La montée et l'ouverture des portes ; des personnages qui bougent et parlent dans des bulles (chaque bulle porte un fait vérifiable) ; Quirinus qui poursuit le curseur sur son étage ; un ciel qui passe du matin au soir en montant.

**Ambiance.** Coupe d'architecte en aplats de couleur, afficheur d'ascenseur en police pixel (clin d'œil à office-day). Typographie du texte : Hanken Grotesk.

**Prix et risques.** Effort élevé : illustrations et petites animations de personnages. Le plus chaleureux et le plus « jeu » de la série.

```text
  toit       Manhattan au coucher du soleil, contact
  étage 6    studio : piano et violoncelle
  étage 5    atelier : Quirinus patrouille
  étage 4    labo : agent LLM            ▲
  étage 3    salle 3D : Cyclife         [4]  afficheur de l'ascenseur = menu
  étage 2    open space : authentification ▼
  accueil    nom, rôle, disponibilité, CV
```

## C. Ordres de grandeur : « From one register to 12 million customers »

**L'idée.** Un zoom continu à travers les échelles réelles du parcours : une instruction (Quirinus), un robot, 13 outils (agent LLM), plus de 100 services de sécurité (plateforme de test), des milliers de requêtes par seconde, des millions d'événements par seconde, 12 millions de clients, plusieurs téraoctets de scans 3D (Cyclife). Chaque palier affiche exactement la bonne quantité d'éléments, puis tout se replie sur une seule personne.

**Pourquoi ce concept.** Les chiffres du CV couvrent douze ordres de grandeur, ce qui est rare et se retient. Comme Toute la pile, c'est un parcours vertical avec une jauge, mais l'axe est la taille et non la profondeur.

**Moments forts.** Une règle logarithmique sur le côté (10⁰ à 10¹²) qui sert de menu ; des particules qui se multiplient en continu (WebGL) ; le tiers d'appels en moins montré en retirant littéralement un tiers du flux ; le repli final sur une personne.

**Ambiance.** Datajournalisme au défilement, comme dans les grands médias : fond blanc, noir, une seule couleur vive pour la donnée. Typographie : Newsreader (serif éditoriale pour les grands chiffres) et Schibsted Grotesk.

**Prix et risques.** Effort moyen à élevé (particules en WebGL, mais formes simples). Très lisible : chaque palier est une phrase factuelle avec un chiffre.

```text
 10¹²  plusieurs téraoctets de scans 3D, Cyclife
 10⁷   12 millions de clients
 10⁶   des millions d'événements par seconde
 10³   des milliers de requêtes par seconde
 10²   plus de 100 services de sécurité
 10¹   13 outils
 10⁰   1 instruction  ◀ départ : un seul point à l'écran
```

## D. Le maître du jeu : « This site is run by an agent »

**L'idée.** Le site est mené par un maître du jeu, version miniature de l'agent LLM de Loïc. Le visiteur explore par choix ou par questions ; à chaque tour, on voit les appels d'outils, le moteur qui valide l'action, puis la réponse rendue en vrais composants (cartes de projet, chronologie, contact). Les questions libres passent par une recherche sourcée qui tourne dans le navigateur, avec le seuil « pas de source fiable ». La trace JSONL de la partie se télécharge.

**Pourquoi ce concept.** C'est l'architecture du projet actuel, transposée : orchestration maison, outils à résultats JSON normalisés, moteur qui valide chaque action, RAG avec seuil, traces par tour, scénarios rejouables.

**Moments forts.** La transparence (l'agent montre son travail) ; une question sans source fiable reçoit un refus honnête ; une « partie rapide » déroule tout le parcours en une minute.

**Ambiance.** Une table de jeu : tapis vert profond, cartes blanches nettes, une couleur de dé. Typographie : Archivo (largeur étendue pour les titres) et Martian Mono pour les appels d'outils.

**Prix et risques.** Effort moyen. Les « chatbots de portfolio » sont à la mode : l'originalité tient à la transparence technique et à l'absence d'IA générative inventive (choix assumé : pas de serveur, pas de coût, pas d'invention). Un bouton « tout voir d'un coup » reste toujours visible pour les recruteurs pressés. C'est le concept le moins proche du parcours au défilement de Toute la pile.

## E. Visite : « A Street View of my work »

**L'idée.** Inspiré de l'application de Cyclife (visites de centrales façon Street View, à partir de téraoctets de scans 3D) et du convertisseur de panoramas de 2023 : le site est la visite virtuelle d'un lieu scanné, rendu en nuage de points. Le défilement fait avancer la caméra de pièce en pièce (salle de contrôle pour Société Générale, labo pour l'IA, atelier pour Quirinus, studio pour la musique), et chaque pièce se matérialise à partir de ses points quand on y entre.

**Pourquoi ce concept.** Cyclife, la 3D en C++ et OpenGL, le convertisseur de panoramas : une vraie compétence graphique, montrée plutôt que racontée.

**Moments forts.** La pièce qui se matérialise ; les flèches au sol pour sauter d'une station à l'autre ; une vue « plan » pour se repérer.

**Ambiance.** Nuage de points sur fond gris clair (et non sur le noir habituel), dégradé d'intensité du bleu à l'orange. Typographie : Hanken Grotesk et Martian Mono pour les coordonnées.

**Prix et risques.** Le plus élevé : WebGL, nuages de points à produire, performance sur mobile. Le plus spectaculaire.

## Toute la pile, rhabillée : trois directions visuelles

Le concept plaît ; seul l'habillage est à refaire. Trois directions, chacune testable en maquette :

| Direction | Couleurs | Typographie |
|---|---|---|
| **Wafer** | blanc en surface, indigo profond en bas, reflets irisés du silicium (couches minces) seulement à la dernière couche | Schibsted Grotesk et Martian Mono |
| **Atelier 2023** | noir et jaune ambré, clin d'œil au site de 2023 (`#fdc200` sur noir) | Archivo étendu pour les titres et IBM Plex Mono |
| **Suisse** | blanc et noir, un bleu Klein (`#002FA7`) comme seule couleur, très grands titres, grille stricte | Hanken Grotesk |

## Recommandation de Claude (deuxième série)

Maquetter **Trace** (le plus original, avec de vraies mesures, et ancré à la fois dans le quotidien chez Société Générale et dans l'IA) et **Ordres de grandeur** (le plus proche de l'expérience de Toute la pile, sur un autre axe), en plus de **Toute la pile rhabillée**. L'immeuble si Loïc veut plus de chaleur et de jeu.

---

# Troisième série (4 décembre)

Demandée par Loïc après la maquette de L'immeuble (son avis sur cette maquette n'est pas encore connu). Même fil que ce qui a plu : un parcours au défilement, un monde illustré ou un système qui se transforme, de vrais faits du CV.

| Concept | Ancrage | Effet waouh | Clarté recruteur | Effort |
|---|---|---|---|---|
| F. Plateforme | office-day (jeu pixel art en équipe, game jam) | ★★★ | ★★ | élevé |
| G. La ville en chantier | Cities: Skylines, Manhattan, « comprendre pour créer » | ★★★ | ★★★ | élevé |
| H. La carte mère | Quirinus, full-stack, du registre au service | ★★★ | ★★ | moyen à élevé |
| I. L'enquête | logs filtrés, appel redondant trouvé (Société Générale) | ★★ | ★★★ | moyen |
| J. Le plateau | agent maître du jeu, jeu de société | ★★ | ★★★ | moyen |

- **F. Plateforme.** Un jeu de plateforme en pixel art qu'on joue en faisant défiler : le personnage avance tout seul à travers des niveaux (BTS, Cyclife, Société Générale, ESIEE, projets). Les objets ramassés sont les compétences, les « boss » sont de vrais défis (l'appel redondant, les 12 millions de clients). Flèches du clavier en option. Écran de fin : « Insert coin to hire ».
- **G. La ville en chantier.** Une ville isométrique se construit au défilement, façon Cities: Skylines : chaque bâtiment qui sort de terre est une expérience ou un projet, les routes et réseaux qui les relient sont les compétences partagées. La grille finit par ressembler à Manhattan ; un terrain vide reste réservé : « your team, March 2027 ».
- **H. La carte mère.** Une carte électronique vue de dessus. Un signal lumineux parcourt les pistes au défilement et traverse les composants : microcontrôleur (Quirinus), processeur (Société Générale), carte graphique (Cyclife, 3D), accélérateur IA (agent LLM). Zoom sur un composant = détail du projet.
- **I. L'enquête.** Le visiteur mène l'enquête sur « l'affaire de l'appel redondant » : il fouille des logs, recoupe des indices, et chaque indice révèle une facette de Loïc. Dénouement : un tiers d'appels en moins, et le profil complet.
- **J. Le plateau.** Un plateau de jeu de société en vue isométrique ; un pion avance case par case au défilement, un dé roule entre les cases. Chaque case est une étape du parcours, les cartes « chance » sont des faits. Le maître du jeu (clin d'œil à l'agent LLM) commente la partie.

**Recommandation de Claude :** G (La ville en chantier), qui prolonge ce qui marche dans L'immeuble (monde illustré, New York, construction progressive) avec la transformation continue de Toute la pile. F si l'envie est de faire un vrai jeu.

## Retour de Loïc (5 décembre) : « moins de 3D »

Contrainte retenue pour tous les concepts : du dessin à plat (vues de face, de dessus, en coupe), pas d'isométrie ni de scène 3D. Conséquence sur la stack : Three.js sort du plan (ROADMAP §6, phase 4 optionnelle), le site devient plus léger. Les concepts de la troisième série, remis à plat :

- **G'. La ville en chantier, en élévation.** La ligne d'horizon vue de face, comme une coupe de rue : chaque bâtiment monte étage par étage au défilement (grue, échafaudage), les réseaux souterrains (eau, électricité, fibre) dessinés en coupe sous la chaussée relient les bâtiments qui partagent une compétence. À la fin, la skyline complète et une parcelle vide avec son panneau de chantier : « your team, March 2027 ». Même langage graphique que L'immeuble, mais l'immeuble devient une ville.
- **J'. Le plateau, vu du dessus.** Un plateau dessiné à plat, comme une boîte de jeu ouverte sur la table : le pion avance case par case, le dé est un simple carré qui roule en 2D.
- **F, H, I** étaient déjà à plat (pixel art de profil, carte vue de dessus, documents d'enquête).

**Recommandation mise à jour :** G' en élévation. Elle réutilise presque tout le moteur et le style de L'immeuble.

---

# Quatrième série (5 décembre) : pro, vivant, pas un jeu

Précision de Loïc : « interactif » ne veut pas dire jeu vidéo. Le site ne doit pas être statique ni mort, mais il doit faire **pro** et le **vendre**. Conséquence : les mondes illustrés et ludiques (L'immeuble, la ville, le plateau, la plateforme) passent au second plan. Le mouvement doit servir le propos : montrer un système, un résultat, une compétence. Toujours à plat, sans 3D.

| Concept | Ancrage | Fait pro | Vivant | Original | Effort |
|---|---|---|---|---|---|
| K. Le schéma vivant | full-stack, Toute la pile | ★★★ | ★★★ | ★★ | moyen |
| L. Avant / après | appel redondant, impact mesuré | ★★★ | ★★ | ★★ | moyen |
| M. La fiche technique | Quirinus, bas niveau, ingénierie | ★★★ | ★★ | ★★★ | moyen |
| N. Release notes | quotidien de développeur, versions | ★★ | ★★ | ★★ | faible |
| O. Le manifeste | « comprendre pour créer » | ★★ | ★★★ | ★★ | moyen |

- **K. Le schéma vivant.** L'accueil est un schéma d'architecture propre (interface, API, services, données, IA, matériel) parcouru en continu par de petites requêtes lumineuses. Au défilement, le schéma zoome sur un nœud et l'ouvre en étude de cas : Société Générale sur le backend, Cyclife sur les données, l'agent LLM sur l'IA, Quirinus sur le matériel. Survoler un nœud montre les technologies réellement utilisées. C'est Toute la pile vue de face, dans le langage visuel des docs techniques haut de gamme.
- **L. Avant / après.** Chaque projet est raconté par ce qu'il a changé. Le défilement fait passer la scène de l'avant à l'après : le diagramme de séquence perd son appel redondant (un tiers d'appels en moins), la chaîne de traitement des scans s'allège, etc. Des chiffres qui s'animent, des diagrammes qui se transforment, rien de décoratif.
- **M. La fiche technique.** Le site imite la fiche technique (datasheet) d'un composant électronique : « LD-2027, ingénieur logiciel ». Brochage (compétences), caractéristiques, courbes de performance qui se tracent au défilement, schéma d'application type (« intégré dans votre équipe »), « valeurs maximales absolues » avec une pointe d'humour. Rigoureux, original, parle aux profils techniques.
- **N. Release notes.** Le parcours présenté comme le journal des versions d'un logiciel : v2027.03 « disponible pour un stage à l'étranger », puis chaque version passée = une expérience, avec ses « features », « fixes » et « breaking changes ». Lignes de diff animées. Simple à maintenir : une nouvelle expérience = une nouvelle version.
- **O. Le manifeste.** Typographie cinétique éditoriale : de grandes phrases (« I want to understand how things work, then build them ») se composent et se recomposent au défilement, et chaque mot clé s'ouvre sur la preuve correspondante (projet, chiffre, extrait de code). Ambiance studio de motion design, très soignée.

**Recommandation de Claude :** K, le schéma vivant, qui garde l'expérience de Toute la pile (ce qui a plu) en la rendant sobre et pro, avec les études de cas de L à l'intérieur. M si Loïc veut le plus original.

---

# Cinquième série (5 décembre) : vendeur pour tout le monde

Précision de Loïc : le site ne doit pas faire « super technique » non plus. Il doit convaincre des RH, des profils business et n'importe quel visiteur. Cible révisée : clair, humain, haut de gamme et vivant, avec des preuves racontées en langage courant. Le détail technique reste accessible, mais en second niveau de lecture (« pour les ingénieurs », dépliable). Les séries 3 et 4 (ludiques ou techniques) passent au second plan.

| Concept | Ce qui vend | Vivant | Original | Effort | Besoin |
|---|---|---|---|---|---|
| P. À la une | portrait humain, ton magazine | ★★★ | ★★ | moyen | une bonne photo |
| Q. L'entretien | répond directement aux questions des RH | ★★★ | ★★ | moyen | réponses à rédiger avec Loïc |
| R. Prochaine destination | l'objectif de stage à l'étranger, mis en scène | ★★ | ★★★ | moyen | aucun |
| S. La page de lancement | présentation premium, très lisible | ★★★ | ★ | moyen | une bonne photo |
| T. En chiffres | des résultats compréhensibles par tous | ★★ | ★★ | faible | chiffres validés par Loïc |

- **P. À la une.** Le site est un portrait de magazine consacré à Loïc. Une couverture qui s'anime (grand titre, photo, accroche), puis un article mis en page au défilement : titres qui se composent, citations en grand, encadrés « en bref », photos qui glissent. Chaque expérience est un chapitre écrit pour tout le monde (« ce que j'ai fait, pourquoi ça compte »). Rubrique dépliable pour le détail technique.
- **Q. L'entretien.** Le site prend la forme d'un entretien d'embauche : le visiteur choisit ses questions (« What do you do? », « Why should we hire you? », « What are you looking for? »), les réponses apparaissent avec des visuels et des preuves. Réponses écrites à l'avance, pas de chatbot. Pressé : un bouton « Just the essentials » montre tout d'un coup.
- **R. Prochaine destination.** Le parcours raconté comme un itinéraire, dans le langage graphique élégant des cartes et des billets de voyage : chaque étape est une escale (formation, entreprise, projet), avec ce qu'elle a apporté. Le trajet se dessine au défilement et s'arrête sur une destination vide : « your team, March 2027 ». Met en scène l'objectif de stage à l'étranger.
- **S. La page de lancement.** Loïc présenté comme une page de lancement de produit haut de gamme : grandes phrases, révélations au défilement, « fonctionnalités » en langage courant (apprend vite, livre, travaille en équipe), chacune adossée à une preuve. Très efficace, mais plus attendu.
- **T. En chiffres.** Une histoire racontée par quelques grands chiffres qui s'animent et que tout le monde comprend : 12 millions de clients servis par la plateforme, un tiers d'appels en moins, plusieurs téraoctets de scans, un jeu fait à quatre. Chaque chiffre s'ouvre sur l'histoire qui l'explique.

**Bonus qui vend, compatible avec tous :** le lien personnalisé (`?for=Acme`), qui adapte l'accueil (« Hello Acme team ») sans rien stocker. Pour une candidature, c'est un argument fort.

**Recommandation de Claude :** P, À la une, avec le lien personnalisé. Q si Loïc préfère un format plus interactif.

---

# Sixième série (5 décembre) : un site pour tous les publics

Précision de Loïc : le site doit aussi plaire aux développeurs et à n'importe qui sur internet, pas seulement aux RH et aux profils business. Chaque public est impressionné par autre chose :

- **RH :** comprendre en 10 secondes qui est Loïc, ce qu'il cherche, comment le contacter.
- **Business :** des résultats concrets, en langage courant.
- **Développeurs :** la qualité d'exécution du site lui-même (fluidité, détails, performance, code propre et public). Pas besoin de contenu technique pour les convaincre : c'est le site qui sert de preuve.
- **Visiteurs curieux :** un moment marquant, une émotion, l'envie de partager.

| Concept | RH | Business | Dev | Curieux | Effort |
|---|---|---|---|---|---|
| U. Une histoire, trois lecteurs | ★★★ | ★★★ | ★★ | ★★ | moyen |
| V. De l'esquisse au site | ★★ | ★★ | ★★★ | ★★★ | moyen à élevé |
| W. Recto verso | ★★★ | ★★ | ★★★ | ★★ | moyen |
| X. Grand format | ★★★ | ★★★ | ★★ | ★★★ | moyen |
| Y. Une forme, plusieurs vies | ★★ | ★★ | ★★★ | ★★★ | élevé |

- **U. Une histoire, trois lecteurs.** Un discret sélecteur en haut : « Recruiter / Developer / Just curious ». Le même récit se réécrit en douceur sous les yeux du visiteur (ton, niveau de détail, preuves mises en avant). Sans choix, une version équilibrée. Répond directement au problème des publics multiples.
- **V. De l'esquisse au site.** La page s'ouvre sur un croquis au crayon de ce même site (cadres, flèches, notes manuscrites). Au défilement, chaque élément se « réalise » : le croquis devient typographie, couleur, photo, mouvement, jusqu'au site fini. Le message est compris par tous (« je construis des choses »), et les développeurs reconnaissent le savoir-faire. Après l'ouverture, le contenu est clair et sobre.
- **W. Recto verso.** Chaque section a un recto, propre et vendeur (ce que j'ai fait, ce que ça a changé), et un verso qu'on retourne d'un geste : les coulisses, annotées comme un carnet d'ingénieur (choix, schémas, extraits de code). Le RH lit le recto, le développeur retourne la carte.
- **X. Grand format.** Le parcours raconté comme un grand reportage interactif de presse en ligne : très grande typographie, photos plein écran, petits graphiques animés lisibles par tous, transitions cinématographiques au défilement. Format familier pour tout le monde, exécution qui impressionne les développeurs.
- **Y. Une forme, plusieurs vies.** Une seule forme graphique (un point, puis une ligne) traverse toute la page en se transformant au défilement en emblème de chaque chapitre : un globe pour l'international, une courbe pour un résultat, un visage pour finir. Motion design très soigné, minimal et haut de gamme.

**Recommandation de Claude :** V (De l'esquisse au site) pour l'ouverture, qui sert d'unique moment orchestré, puis un contenu sobre façon X. Le sélecteur de U et le lien personnalisé en bonus.

---

# Références de Loïc (5 décembre) et direction qui en découle

Portfolios que Loïc trouve intéressants (captures de Claude le 5 décembre) :

| Site | Ce qui frappe |
|---|---|
| mysticsaba.com | Sombre, très sobre (Satoshi + JetBrains Mono). Une phrase d'accroche à la première personne, en deux tons. Projets montrés en très grandes captures, chacune avec rôle, technologies et liens. |
| thibaut.cool | Noir, grand serif (Garamond), une direction artistique forte : objets rétro posés sur des étagères, télé avec logo en ASCII. « Let's make it move. » Beaucoup de personnalité et d'humour. |
| berachem.dev | Clair, très orienté recruteur : photo, nom en grand, icônes de contact, compteurs (36 projets), logos des entreprises, compétences en badges. Également passé par l'ESIEE. |
| arnocellarier.fr | Façon page produit Apple : phrases énormes révélées mot à mot au défilement, vrais projets dans des écrans d'appareils, bouton de contact en bulle iMessage (« Hey ! On discute ? »). |
| ollivere.webflow.io | Fond crème, serif, « Great Design. No Nonsense. » : un T-rex dessiné vient manger le mot « Nonsense ». Logos clients, phrases courtes et claires. |

**Ce qu'ils ont en commun :**
- Une structure classique (accroche, projets, à propos, contact), pas de métaphore filée sur tout le site. C'est sans doute pour ça que les séries 1 à 6 ne tombaient pas juste.
- Une phrase d'accroche claire, à la première personne, en très grand.
- Les vrais projets montrés en grand (captures, appareils, photos).
- Un seul moment signature, drôle ou surprenant, qui donne de la personnalité.
- Une direction artistique tenue du début à la fin, et une exécution soignée (c'est ce qui convainc les développeurs).

**Direction proposée (à valider) :** portfolio classique et impeccable, en anglais clair, avec :
1. Accroche : nom, une phrase, disponibilité (stage à l'étranger, mars à septembre 2027), CV et contact.
2. Bandeau de confiance : Société Générale, Cyclife (groupe EDF), ESIEE.
3. Projets choisis, en grand : une phrase en langage courant, le résultat, et un volet dépliable « how it works » pour les développeurs.
4. Une phrase manifeste révélée au défilement.
5. À propos avec photo et personnalité.
6. Contact mémorable.

**Moment signature proposé (écarté par Loïc) :** la phrase d'accroche contient un mot en double (« I make complex systems simpler simpler. ») ; au défilement, le doublon est barré puis retiré, comme l'appel redondant supprimé chez Société Générale. Tout le monde comprend la blague, les développeurs y voient l'histoire vraie.

**Point d'attention :** le travail chez Société Générale et Cyclife est sans doute confidentiel ; il faudra savoir quels visuels Loïc peut montrer (Quirinus, office-day, agent LLM, NiceChat, autres).

**Validation de Loïc (5 décembre) :** direction acceptée, sauf le mot en double. Il a peu de visuels à montrer.

**Maquette construite : `prototypes/vitrine.html`.**
- Accroche, bandeau de confiance, projets, manifeste, à propos, contact ; thème clair ou sombre.
- Peu d'images : les visuels des projets sont faits de chiffres réels et d'annotations au stylo (12M, 1 appel sur 3, 13 outils, 1 semaine, 100 %). Seule la photo de Quirinus est une vraie image.
- Moment signature : Quirinus, le robot sentinelle qui « marque les intrus au stylo » (fait du CV), dessiné à plat. Il se réveille, entoure « abroad » dans l'accueil, puis l'adresse e-mail au contact. Un clic le relance. Sa batterie affiche la part de la page lue.
- Lien personnalisé `?for=Acme`. Les textes sont des brouillons à relire avec Loïc.

## Retour de Loïc sur la Vitrine (5 décembre)

« J'aime beaucoup, on va partir sur ce genre de maquette. » Le genre est validé : portfolio classique, soigné, vivant, un moment signature.

À changer :
- Quirinus ne doit pas être une mascotte aussi présente.
- L'appel redondant n'est peut-être pas le meilleur point à mettre en avant chez Société Générale. Les candidats plus forts sont la plateforme de test conçue seul de bout en bout (plus de 100 services de sécurité), et le changement en production pour 12 millions de clients.
- Agent LLM : l'équipe compte 3 personnes. Ne pas écrire qu'il dirige ou mène quoi que ce soit.
- Les maquettes sont désormais construites en français.

# Septième série (5 décembre) : variantes dans le style Vitrine

Même base pour toutes : structure classique, contenu clair, deux niveaux de lecture. Ce qui change, c'est la direction artistique et le moment signature. Toutes font avec peu de visuels.

| Variante | Moment signature | Pour qui surtout | Effort |
|---|---|---|---|
| A. Le CV qui se déplie | la feuille du CV devient le site | RH, tout le monde | moyen |
| B. Le carnet annoté | des notes au stylo s'écrivent dans les marges | tout le monde | faible |
| C. Prochain départ | un billet dont la destination défile jusqu'à la ville du visiteur | tout le monde, international | moyen |
| D. La frise | une frise de 2021 à 2027 qui finit sur une case vide « votre équipe » | RH, business | moyen |
| E. La partition | la page se lit comme une partition, la progression est une portée | curieux, personnalité | moyen |

- **A. Le CV qui se déplie.** L'accueil montre le CV d'une page, posé comme une vraie feuille. Au défilement, chaque ligne du CV glisse hors de la feuille et se déplie en section complète, avec phrase claire, chiffre et détail. À la fin, la feuille se replie et devient le bouton de téléchargement. Les RH reconnaissent immédiatement le document, et le site devient « la version longue du CV ». Le CV sert de visuel principal.
- **B. Le carnet annoté.** La Vitrine sans mascotte : une page imprimée, propre, que la main de Loïc annote au fil de la lecture (cercles, soulignés, flèches, petites notes en marge). Un bouton « sans annotations » donne la version épurée. C'est la variante la plus proche de la maquette validée.
- **C. Prochain départ.** Direction artistique inspirée des billets et panneaux d'aéroport, en sobre. L'accueil affiche un billet : départ Paris, mars 2027. La destination défile en volets comme sur un panneau d'affichage, puis s'arrête sur la ville déduite du fuseau horaire du visiteur, sans rien stocker ni envoyer. Met en scène l'objectif du stage à l'étranger.
- **D. La frise.** Le parcours sous forme de frise horizontale qui avance au défilement : Champollion 2021, EPSI et le BTS, Cyclife, Société Générale, ESIEE, les projets. La dernière case, mars 2027, est vide : « votre équipe ? ». Avec `?for=Acme`, elle se remplit du nom de l'entreprise.
- **E. La partition.** Clin d'œil au piano et au violoncelle : les séparations de sections sont des portées, et l'indicateur de lecture est une petite portée où des notes apparaissent au fil de la page. Le son est coupé par défaut ; un bouton permet d'entendre quelques notes. Discret, élégant, donne de la personnalité.

**Recommandation de Claude :** A (Le CV qui se déplie), la plus originale, et compréhensible en deux secondes par un recruteur. B si Loïc veut rester au plus près de la Vitrine. Le billet de C ou la case vide de D peuvent s'ajouter en touche finale à n'importe quelle variante.

## Choix de Loïc sur la septième série (5 décembre)

- Il aime beaucoup la case vide « Votre équipe ? » (idée D) : elle est reprise dans les deux maquettes.
- Les phrases de positionnement doivent mettre en avant la vision à long terme : un ingénieur qui pense besoin, produit, marketing et projets ambitieux, pas seulement un technicien. Phrases retenues pour les maquettes (brouillons) :
  - accroche : « Je construis des logiciels utiles, du besoin à la mise en production. »
  - vision : « Le code n'est qu'un outil. Ce qui m'intéresse, c'est le produit : partir d'un vrai besoin, construire pour ceux qui s'en servent, et voir loin. »
- Les anciennes maquettes (Traceur, Toute la pile, L'immeuble) ont été supprimées à sa demande, avec leurs fichiers propres. Il ne reste que `vitrine.html`.
- Maquettes construites, en français, avec les corrections de contenu (plateforme de test et 12 M en avant chez Société Générale, projet IA « à trois », Quirinus simple projet) :
  - `prototypes/cv.html` : A, Le CV qui se déplie. La feuille du CV reste à droite ; la ligne de la section lue s'allume et son titre s'envole vers la section. La case vide est la première ligne de l'expérience et s'allume au contact.
  - `prototypes/depart.html` : C, Prochain départ. Carte d'embarquement dont la destination défile en volets, puis s'arrête sur l'entreprise (`?for=`), sinon la ville du fuseau horaire si elle est hors de France, sinon « Votre équipe ? ». Parcours en panneau des départs, réalisations marquées de tampons.
  - Base commune : `prototypes/assets/base.css` et `base.js`.

## Choix de Loïc sur A et C (5 décembre) : la Vitrine devient la base

- A (Le CV qui se déplie) : il l'aime, mais l'écarte pour la maintenance (chaque ligne du CV doit rester synchronisée avec une section).
- C (Prochain départ) : il est fan de la carte d'embarquement, pas du panneau des départs ni des tampons.
- Décision : la Vitrine devient la maquette par défaut, enrichie des bons éléments de C. `cv.html` et `depart.html` restent dans `prototypes/` comme archives.
- La carte d'embarquement ne doit pas être tout en haut : on veut d'abord que le visiteur lise et connaisse Loïc. Elle est placée en fin de page, dans une section « Prochaine étape : votre équipe ? » qui sert de contact. Les volets ne se lancent qu'à son apparition à l'écran.
- Bandeau « Expérience et formation » : des logos plutôt que du texte, HSBC ajouté, EPSI Paris retiré. Logos Société Générale, HSBC et ESIEE Paris récupérés dans `prototypes/assets/logos/` (Wikimedia Commons et site de l'ESIEE). Le logo de Cyclife n'a pas pu être téléchargé (site protégé contre les robots) : logotype en texte, provisoire.
- Vitrine réécrite en français, sur la base commune, avec tous les retours de contenu (plateforme de test et 12 M en avant chez Société Générale, appel redondant en détail technique ; projet IA « à trois, ma partie » ; Quirinus simple projet, plus de mascotte ; phrases de vision et « À propos » orientées produit).
- Questions ouvertes : à quoi correspond HSBC (poste, dates) ? Ce n'est pas dans les CV. Logo officiel de Cyclife à fournir.

## Retours de Loïc sur la Vitrine retravaillée (5 décembre)

- Fin de page : retour à l'ancien contact (« Parlons-en. », e-mail, CV, LinkedIn, GitHub).
- La carte d'embarquement devient un easter egg : elle s'ouvre en fenêtre par le petit avion du pied de page, ou en tapant « voyage ». Les volets se lancent à l'ouverture.
- Pas de photo de Loïc sur le site : l'emplacement du portrait est supprimé, « À propos » passe en deux colonnes (titre, texte).
- Plus de cercles dessinés au stylo (comme autour de « à l'étranger »). Les soulignés des chiffres restent.
- Maître du jeu IA et Quirinus : des illustrations à plat remplacent les chiffres et la photo. Pour l'IA : les règles du jeu, une loupe, une seule machine et une réponse vérifiée. Pour Quirinus : la pièce vue de dessus, sa ronde (animée), la mesure de la pièce et un intrus barré au stylo.
- « Projets choisis » devient « Ce que j'ai construit » (écho à l'accroche « Je construis des logiciels utiles »).
- Logo de Cyclife : introuvable en vectoriel. Le site de Cyclife et la plaquette d'EDF refusent les téléchargements automatiques. Le logo vient d'une présentation officielle de Cyclife (FISA Euradwaste 2025), en 127 × 45 pixels : suffisant pour la maquette, à remplacer pour le site final.

## Retours de Loïc (6 décembre)

- Loïc a retiré lui-même « Bonjour, je suis Loïc. » de l'accroche et raccourci la phrase de vision (« … construire pour ceux qui s'en servent. »). Le script ne plante plus sans cette ligne quand `?for=` est utilisé.
- Nicechat et Junior ESIEE : plus de deux blocs collés. Ils forment une liste « Et aussi » : une ligne par réalisation, séparées par des filets, avec le chiffre à gauche, et un lien vers le code pour Nicechat.
- Société Générale : les deux grands chiffres sont remplacés par une illustration à plat (la plateforme de test dont les services se cochent un à un, et un téléphone qui reçoit un code). Les chiffres 100+ et 12 M passent en dessous, en taille moyenne.
- Quirinus : la vidéo de démonstration du README du dépôt (`docs/demo.gif`) remplace l'illustration. Le GIF de 3,9 Mo est converti en MP4 de 360 Ko (`assets/quirinus-demo.mp4`, avec une image d'attente). Texte précisé d'après le README : il mesure sa zone, se place au centre, patrouille et pique au stylo tout intrus qu'il percute ; il a aussi fait le logo. Lien vers le code ajouté.
- Animation de fond : des courbes de niveau (comme sur une carte topographique) dans l'accroche. Elles évoluent lentement et se soulèvent sous la souris, s'effacent derrière le texte, et sont figées si l'utilisateur réduit les animations. Alternative envisagée : une carte du monde à plat avec des routes depuis Paris, plus liée au stage à l'étranger, mais qui demande des données géographiques.
- Courbes de niveau en fond : Loïc n'est pas fan, retirées.

## Choix de Loïc sur les suggestions (6 décembre)

- Contenu : il ignore les points HSBC, postes et pays visés, Cyclife et recommandation. Seules les spécificités françaises sont expliquées : alternance (« je partage mon temps entre l'école et mon équipe »), diplôme d'ingénieur (équivaut à un master), BTS (deux ans après le bac), Junior-Entreprise (« cabinet de conseil étudiant ») et CNJE.
- Ajouts : un parcours en une ligne (2022 BTS, 2024 ESIEE et Société Générale, 2027 stage à l'étranger) et les technologies (langages, frameworks, outils, d'après le CV) dans « À propos ». « B1 » retiré : « anglais (TOEIC prévu en mars 2027) ».
- Formulations : intro des projets « Des systèmes utilisés par des millions de personnes, et des projets construits de A à Z. » ; la liste est scindée en « Et aussi » (Nicechat) et « Hors du code » (Junior ESIEE).
- Disposition : fiche de trois lignes à droite de l'accroche (actuellement, formation, disponibilité) ; phrase de vision déplacée juste après les logos et raccourcie (150vh) ; Société Générale en pleine largeur.
- Moment signature : l'illustration de Société Générale, pilotée par le défilement. Sur ordinateur, elle reste fixée à l'écran pendant que l'on défile (section de 260vh) : la plateforme envoie des requêtes, les 100 services s'allument (compteur jusqu'à « 100+ »), puis un point part vers le téléphone, le code s'affiche et le compteur monte à « 12 M ». Sur mobile, mise en page verticale sans écran fixe. Si les animations sont réduites, l'état final s'affiche directement.

## Retours de Loïc sur la Vitrine (6 décembre, suite)

- Logo Société Générale : celui du groupe remplace celui de la banque de détail (Wikimedia Commons, « File:Société Générale.svg », domaine public).
- deLACHAISE Immobilier ajouté au bandeau, en texte provisoire. Logo officiel et orthographe à confirmer (la recherche donne « de LACHAISE Immobilier », Paris 5e).
- La fiche à droite de l'accroche est supprimée : l'accroche repasse sur une colonne.
- Société Générale ne doit pas ressembler à du test. Texte réécrit : les services de l'équipe vérifient que c'est bien vous, ma plateforme réunit plus de 100 de ces services, se branche sur l'authentification de la banque et retrouve les traces de chaque requête dans les logs. Nouvelle animation, toujours pilotée par le défilement (300vh, quatre étapes numérotées) : un client confirme un virement, la demande traverse le réseau des services de sécurité pendant que ma plateforme retrouve la requête dans les logs, le code part par SMS (le choix du canal est mon changement), le virement est validé, compteur 12 M.
- Cyclife : nouvelle animation en pleine largeur, façon application de visite virtuelle. La salle des machines (dessin à plat sur 360°) se reconstruit à partir d'un nuage de points, puis la vue tourne seule et avance de point en point. On peut glisser pour regarder autour. Mini-carte avec champ de vision, boussole, repères d'équipements, porte de zone contrôlée. Figée si les animations sont réduites.
- Aucun « ; » dans les textes du site (ça fait texte généré par IA).
- « À propos » repensé : une phrase, une frise 2022 → 2027 (BTS, stages Cyclife, ESIEE et Société Générale, Junior ESIEE, « Votre équipe ? »), puis trois colonnes : langues, technologies, en dehors du code (piano et violoncelle, finance de marché, veille IA, d'après le CV).

## Retours de Loïc (6 décembre, soir)

- Animation Société Générale : il l'adore, mais la plateforme ressemblait à un simple lecteur de logs. Son idée de départ : remplacer Postman dans l'équipe. Elle répertorie tous les services, permet de les appeler et d'enregistrer des appels prêts à rejouer, génère des jetons, et c'est après un appel qu'on ouvre les logs filtrés dans le centre de logs. Le panneau devient une petite application : catalogue des services (compteur jusqu'à 100+), service sélectionné, appels enregistrés (« Virement · SMS »), bouton « Appeler », « Jeton généré », « 200 OK » et « Voir les logs filtrés ». Texte et détails techniques réécrits dans ce sens.
- Cyclife : « trop » d'interface. On garde l'essentiel, le nuage de points 3D d'une centrale : environ 29 000 points générés dans le navigateur (cuve, générateurs de vapeur, réservoirs, pompes, tuyauteries, passerelle, pont roulant), numérisés autour d'une station de scanner, puis la vue oscille lentement et se tourne à la souris. Fond sombre, une seule étiquette « Zone à accès restreint ». Texte : l'application donne accès, depuis un bureau, à des zones industrielles très confidentielles. Exception assumée à la règle « pas de 3D », à la demande de Loïc.
- « À propos » rassemblé en fin de page : pas convaincu. Les informations sont réparties là où elles servent : la frise devient « Parcours » et débouche sur « Parlons-en. », les technologies passent dans la liste après les projets (« Avec quoi je construis »), les centres d'intérêt sous « Hors du code », les langues dans le contact (« écrivez-moi, en français ou en anglais »).
- Thème sombre légèrement éclairci (fond #18191D au lieu de #0E0F11, surfaces et filets ajustés).

## Profil polyvalent, logos des technologies, appels partagés (6 décembre)

- Crainte de Loïc : être vu comme un « codeur d'application » alors qu'il vise aussi data, IA, DevOps et cloud, embarqué, et des secteurs comme la finance, l'aéronautique et le spatial, l'industrie lourde, l'énergie ou la biotech. Réponse appliquée : des étiquettes de domaine sur chaque projet (Finance · Sécurité · Microservices, Énergie · Nucléaire · Données 3D, IA générative · RAG · LLM en local, Embarqué · Robotique · Assembleur ARM, Back-end · Déploiement continu), et une phrase dans l'intro des projets : « De la banque au nucléaire, de l'IA à l'embarqué. » Pistes proposées, pas appliquées : « systèmes » plutôt que « logiciels » dans l'accroche, un sous-titre sans « développeur full-stack », un paramètre `?focus=` qui réordonne les projets selon le poste visé.
- Technologies : logos plutôt que du texte, regroupés en quatre colonnes (Logiciel, Données et IA, Cloud et DevOps, Bas niveau). Icônes Simple Icons (licence CC0) dans `prototypes/assets/tech/`, intégrées dans la page, monochromes, couleur de la marque au survol. SQL : icône neutre dessinée.
- Plateforme Société Générale : les scénarios d'appel enregistrés sont publics sur la plateforme, avec gestion des droits (utilisation et duplication pour tous, modification et suppression réservées à l'auteur). Ils facilitent le partage des appels aux microservices de l'équipe et servent surtout aux appels manuels de l'équipe et des homologateurs avant une mise en production. Texte, détails techniques et panneau de l'animation (« Appels partagés ») mis à jour.

## Étiquettes retirées, accroche, logos, un seul site (6 décembre, nuit)

- Les bulles d'étiquettes et la petite ligne au-dessus des titres font « typique IA » : bulles supprimées partout, la ligne de contexte (entreprise, dates) passe sous le titre, comme une signature.
- Accroche : « Je construis des systèmes utiles, du besoin à la mise en production. » Le sous-titre garde « développeur full-stack » pour Société Générale.
- Bandeau de logos : deLACHAISE Immobilier en police à empattements (Cormorant Garamond, chargée seulement pour ce mot dans la maquette), Alten ajouté en texte provisoire. Le logo d'Alten de Wikimedia est l'ancien emblème, illisible en petit : logo officiel à fournir. À préciser : ce que représente Alten (absent des CV), comme pour HSBC.
- Pas de version par candidature : un seul site pour tout le monde. `?for=` est retiré de la Vitrine. Seuls la langue et le pays changeront, le pays servant par exemple au français canadien, ou aux noms de diplômes différents entre anglais britannique et américain (fr-FR, fr-CA, en-GB, en-US). À prendre en compte en phase 1 (contenus et routes).
- Relecture de sécurité des textes Société Générale demandée par Loïc : points sensibles listés dans la réponse (jetons et bibliothèques d'authentification internes, volumes de trafic, appel redondant, noms de services et chemins dans l'animation, mot « publics »), à trancher avec lui et idéalement à faire valider par son manager.
- Relecture de sécurité appliquée (accord de Loïc) : plus de jetons ni de bibliothèques d'authentification internes (« reliée aux outils internes de la banque »), plus de volumes de trafic, plus d'appel redondant, plus de « REST et SOAP » ni de ligne de technologies sous Société Générale, « publics » devient « partagés entre les utilisateurs de la plateforme ». Animation : services aux noms génériques (Vérification, Envoi du code, Choix du canal, Confirmation, Notifications, Historique), plus de chemins façon URL ni de « POST », « Scénario chargé » au lieu de « Jeton généré », « Réponse reçue » au lieu de « 200 OK · 84 ms », légende « Illustration simplifiée, noms et valeurs fictifs ». Gardés : 12 millions de clients et 4 applications (déjà sur le CV), à faire valider par son manager. Le CV contient encore les détails retirés du site (jetons de test, millions d'événements par seconde, REST et SOAP).
- Plus aucune interface graphique de la plateforme dans l'animation (choix de Loïc, par discrétion) : le panneau façon application est remplacé par « ma plateforme, conçue seul » et quatre rôles qui s'allument au défilement (100+ services répertoriés, chaque service appelé en un clic, des scénarios d'appel partagés, les logs filtrés après l'appel). Légende : « Illustration simplifiée, valeurs fictives. »
- Alten : son vrai logo est l'emblème coloré (Wikipédia anglais, « File:ALTEN logo.svg »), affiché plus grand (54 px) que les autres logos car il est vertical. Le site d'Alten refuse les téléchargements automatisés (403).
- Textes français : écrits pour des lecteurs français, canadiens et suisses, sans explications pour l'international (plus de « diplôme en deux ans après le bac », « équivalent d'un master », ni de description de la Junior-Entreprise). Les gros ajustements de noms (diplômes, Junior-Entreprise, alternance) se feront dans la version anglaise.
- Correction de Loïc : la plateforme et le choix du canal SMS ou appel vocal sont deux missions différentes, sans lien. Et la plateforme n'est pas dans le parcours des transactions : c'est un outil à côté, pour les développeurs qui supervisent, testent et font des opérations manuelles sur leurs services. La section Société Générale est donc découpée en deux missions avec chacune son sous-titre et son schéma : « Une plateforme pour les développeurs » (schéma apparu au défilement, non piloté : les développeurs, ma plateforme, quatre liens « superviser, tester, appeler à la main, lire les logs filtrés » vers une grille de 100+ services, puis de temps en temps un appel qui part vers un service) et « Le bon canal pour 12 millions de clients » (l'animation pilotée par le défilement, sans plus aucune trace de la plateforme). Le texte précise : « Elle travaille à côté du trafic des clients, qui ne passe jamais par elle. »
- Les maquettes `cv.html` (A) et `depart.html` (C) sont supprimées : la Vitrine est la maquette finale. Supprimés avec elles : `assets/quirinus.jpg`, le panorama et le paramètre `?for=` de `base.js` et `base.css`, qui ne servaient qu'à elles. Elles restent récupérables dans l'historique Git de la branche `sandbox` (commit 4040fc4).
