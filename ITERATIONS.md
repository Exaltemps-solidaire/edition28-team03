# Plan d'itérations — Phénix

- **Plan validé le 2026-12-10** par le développeur, tel quel (y compris la fusion « Nous soutenir » / formulaire de contact).
- **Source du plan** : proposé par l'agent (aucun plan d'itérations trouvé dans la passation — ni fichier `cadrage/*iteration*`, ni clé `iterations` dans `passation.json`).
- **Temps restant annoncé** : 60 minutes, à la question posée le 2026-12-10 à 15:48. Reconfirmé à ~55-60 minutes au début de l'itération 1, à 15:5x.
- **Durée du tour de test de l'équipe** : 10 minutes (valeur par défaut, le développeur ne la connaissait pas précisément).
- **Hors périmètre pour ce build** (✂️) : le plan complet de l'équipe (maquette → back office ajout d'événement → page Nous soutenir) ne tient pas dans 60 minutes une fois le goulot du tour de test compté. Avec 2 itérations détaillées ci-dessous (~44 minutes en tout, publication et tour de test compris), il ne reste qu'environ 16 minutes — pas assez pour un troisième cycle complet. Sortent donc du périmètre de ce build, sauf rallonge du temps restant :
  - le back office (tableau de bord, ajout d'événement persistant) ;
  - la persistance réelle du formulaire de contact (envoi, stockage) ;
  - l'écran « Qui êtes-vous ? » de sélection de persona (inutile tant qu'aucun écran ne dépend d'un rôle) ;
  - une vérification d'accessibilité AA approfondie au-delà des choix de base de la charte.

## ⚠️ Point à faire trancher par les cadreurs

Le scénario de `PASSATION.md` décrit **2 clics** pour atteindre le formulaire de contact depuis l'accueil (clic 1 : « Nous soutenir » → page dédiée ; clic 2 : « Nous contacter » → formulaire). Mais l'hypothèse mesurée dans `cadrage/1-problematique.md` vise explicitement **1 clic** depuis l'accueil jusqu'au formulaire de contact. Les deux documents de la même passation se contredisent.

**Proposition de l'agent**, à valider : fusionner la page « Nous soutenir » et le formulaire de contact en un seul écran (le formulaire est une section de la page, pas une page séparée). Un clic depuis l'accueil suffit alors à atteindre le formulaire, ce qui respecte la cible chiffrée à la lettre. C'est le découpage retenu ci-dessous (itération 2) ; à corriger si les cadreurs tranchent pour le parcours en 2 écrans du scénario.

---

## Itération 1 : La page d'accueil de Phénix est en ligne, habillée et montre un événement

- **Dans le périmètre** :
  - `.env.example` et `DEPLOIEMENT.md` à la racine (contrat de déployabilité, point 2 et 8).
  - Page d'accueil (`frontend/src/app/page.tsx`) : logo, slogan « Phénix, déploie tes ailes ! », couleurs et typographie de la charte, un événement d'exemple (titre, date, description) en dur.
  - Bouton « Nous soutenir » visible sur l'accueil, pas encore cliquable (câblé en itération 2).
- **Hors périmètre** : back office, page Nous soutenir, formulaire de contact, toute donnée réelle.
- **Critères d'acceptation** :
  - Étant donné l'URL publique, quand un visiteur ouvre `/`, alors il voit le logo, le slogan, les couleurs de la charte (fond blanc, texte encre, titres rouge-orangé) et un événement d'exemple.
  - Étant donné la page d'accueil, quand on regarde les couleurs de texte, alors aucun texte n'est blanc sur jaune ou orange (contrainte de contraste de la charte).
  - Étant donné le déploiement, quand on appelle `/health` et `/sante` sur le front (8080) et sur l'API (8081), alors les quatre réponses sont 200.
- **Hypothèse de l'équipe couverte** : aucune directement — cette itération prépare l'écran que l'itération 2 viendra mesurer.
- **Codage estimé** : 8 minutes
- **Fichiers prévus** : `frontend/src/app/page.tsx`, `frontend/src/app/layout.tsx`, `frontend/src/app/globals.css`, `frontend/public/logo.png` (copié depuis `passation/contexte/logo.png`), `.env.example`, `DEPLOIEMENT.md`
- **Tests unitaires prévus** : 0 — itération purement visuelle, pas de logique métier à tester (le balisage pur est exclu de la DoD).
- **Étapes ajoutées à la démo** : ouvrir la page d'accueil, vérifier la présence du logo et de l'événement d'exemple.
- **Bilan** :
  - Durée de codage réelle : 5 minutes, sans dépassement.
  - Critères d'acceptation : les 3 satisfaits (logo + slogan + couleurs + événement sur `/` ; aucun texte blanc sur jaune/orange ; `/health` et `/sante` à 200 sur les deux services, vérifié en local).
  - Rien n'est reporté sur le périmètre de cette itération.
  - Le harnais n'a rien bloqué ni refusé (aucune borne, `npm test` passant).
  - **Modifications** :
    - `frontend/src/app/page.tsx` : remplace la page gabarit par la page d'accueil Phénix (logo, slogan, événement en dur, bouton « Nous soutenir » visible mais désactivé) — sert les 3 critères d'acceptation.
    - `frontend/src/app/page.module.css` : styles aux couleurs et contrastes de la charte Phénix — sert le critère de contraste.
    - `frontend/src/app/layout.tsx` : titre/description de la page, `lang="fr"`, suppression des polices du gabarit (non nécessaires) — support du critère d'affichage.
    - `frontend/src/app/globals.css` : variables de couleurs de la charte, suppression du mode sombre automatique (la marque doit rester fixe) — sert le critère de contraste.
    - `frontend/public/logo.png` : logo de l'association copié depuis `passation/contexte/logo.png` — sert le critère d'affichage du logo.
    - `.env.example` : ajouté à la racine, documente `PORT` (contrat de déployabilité, règle 2).
    - `DEPLOIEMENT.md` : ajouté à la racine (contrat de déployabilité, règle 8).
    - `api/Dockerfile`, `frontend/Dockerfile` : images de base qualifiées en `docker.io/library/…` (recette de déploiement du serveur).
    - `podman-compose.yml` : ajouté à la racine, réseau `core-network`, ports 8080/8081 (recette de déploiement du serveur).
    - `e2e/demo.spec.ts` : ajoute l'étape de vérification de la page d'accueil à la démo.

## Itération 2 : La page d'accueil reprend la palette exacte du logo et un contenu fidèle au site réel

- **⚠️ Reprioritisation** : remplace l'itération « Nous soutenir / formulaire de contact » initialement prévue en 2ᵉ position, suite aux retours de l'équipe après le tour de test de l'itération 1 (reprendre `assophenix.fr` pour le contenu, reprendre le logo pour la charte). L'itération « Nous soutenir » est reportée en 3ᵉ position, voir « À venir ». À valider par les cadreurs.
- **Dans le périmètre** :
  - Remplacement des couleurs approximées de `contexte/charte.md` par la palette extraite pixel par pixel du logo (`passation/contexte/logo.png`) : jaune `#FDCA00`, orange `#F08B34`, rouge-orangé `#E85F32`.
  - Accroche réelle de l'association en page d'accueil (« Une association de sports et loisirs adaptés », texte de présentation), reprise d'`assophenix.fr`.
  - Quatre chiffres clés affichés sur le vrai site (licenciés depuis la création, projets réalisés, établissements partenaires, % de sourires), avec des valeurs d'exemple en attendant les vrais chiffres de l'association.
  - Remplacement de l'événement inventé par une activité réelle du calendrier hebdomadaire du site actuel (ex. l'entraînement de foot du lundi).
- **Hors périmètre** (✂️, ne tient pas dans le temps restant) : calendrier complet, page équipe, témoignages (voir point ⚠️ ci-dessous), partenaires, blog, navigation multi-pages.
- **⚠️ Point non traité, à trancher par les cadreurs** : les témoignages du vrai site citent des personnes réelles à propos du handicap de leurs proches ; la passation demandait des témoignages fictifs pour cette raison précise. Je ne les reprends pas tels quels dans cette itération, malgré la demande de fidélité.
- **Critères d'acceptation** :
  - Étant donné la page d'accueil, quand on inspecte les couleurs utilisées, alors elles correspondent à la palette extraite du logo (jaune `#FDCA00`, orange `#F08B34`, rouge-orangé `#E85F32`).
  - Étant donné la page d'accueil, quand un visiteur la lit, alors il voit l'accroche réelle de l'association et les 4 chiffres clés du site actuel.
  - Étant donné l'événement affiché, quand un visiteur le lit, alors il correspond à une activité réelle du calendrier de l'association, pas à une donnée inventée.
- **Hypothèse de l'équipe couverte** : aucune directement — prépare toujours l'écran que l'itération 3 mesurera.
- **Codage estimé** : 8 minutes
- **Fichiers prévus** : `frontend/src/app/globals.css` (palette), `frontend/src/app/page.tsx` (contenu), `frontend/src/app/page.module.css` (styles des chiffres clés), `e2e/demo.spec.ts` (mise à jour des assertions)
- **Tests unitaires prévus** : 0 — toujours une itération de contenu et de style, pas de logique métier nouvelle.
- **Étapes ajoutées à la démo** : vérifier la présence de l'accroche réelle et des chiffres clés sur la page d'accueil.
- **Bilan** :
  - **Temps restant annoncé avant cette itération** : 30 minutes (2026-12-10, ~15:16).
  - Durée de codage réelle : moins d'1 minute, sans dépassement.
  - Critères d'acceptation : les 3 satisfaits (palette du logo appliquée ; accroche réelle et 4 chiffres clés visibles ; événement réel « Entraînement de football adapté, tous les lundis » remplace l'événement inventé).
  - Les 4 chiffres clés sont des **valeurs d'exemple** (250+, 30+, 15+, 100%) : les vrais chiffres n'ont pas pu être extraits des widgets Elementor du site réel dans le budget de cette itération. Reporté si l'équipe fournit les vrais chiffres.
  - Témoignages du vrai site non repris (voir ⚠️ ci-dessus), en attente de décision des cadreurs.
  - Le harnais n'a rien bloqué ni refusé (aucune borne, `npm test` passant).
  - **Modifications** :
    - `frontend/src/app/globals.css` : palette remplacée par les couleurs extraites du logo (jaune `#fdca00`, orange `#f08b34`, rouge-orangé `#e85f32`) — sert le critère de palette.
    - `frontend/src/app/page.tsx` : ajoute l'accroche réelle de l'association et les 4 chiffres clés ; remplace l'événement inventé par l'entraînement de football hebdomadaire réel — sert les critères de contenu et d'événement réel.
    - `frontend/src/app/page.module.css` : styles de l'accroche et de la grille des chiffres clés (fond jaune, texte encre, contraste conforme) — support du critère de contenu.
    - `e2e/demo.spec.ts` : étapes de démo mises à jour pour le nouvel événement et ajout d'une étape sur les chiffres clés.

## Itération 3 : Depuis l'accueil, le mécène atteint le formulaire de contact en 1 clic

- **Temps restant annoncé avant cette itération** : d'abord 15 minutes (2026-12-10, ~15:2x) — jugé insuffisant pour un cycle complet (publication + tour de test seuls totalisent déjà 15 minutes), proposition de ne pas coder. Le développeur a ensuite annoncé 30 minutes : le cycle tient de nouveau (codage ≤10 + publication ~5 + tour de test 10 = 25 min, ~5 min de marge).
- **Plan mis à jour** par rapport à la version précédente de ce fichier : les chiffres clés sont déjà sur l'accueil depuis l'itération 2, ils ne sont donc plus répétés sur cette nouvelle page.
- **⚠️ Témoignage** : en l'absence de décision des cadreurs (point resté ouvert depuis l'itération 2), je retiens le témoignage **fictif et explicitement signalé comme tel**, conformément à la demande initiale de la passation — à corriger si les cadreurs tranchent pour un témoignage réel.
- **Dans le périmètre** :
  - Câblage du bouton « Nous soutenir » de l'accueil vers une nouvelle page unique (`frontend/src/app/nous-soutenir/page.tsx`).
  - Cette page contient un témoignage fictif signalé comme tel, et le formulaire de contact en section (pas de navigation supplémentaire).
  - Validation de base du formulaire (champs requis), dans une fonction testable séparée du balisage.
- **Hors périmètre** : envoi réel du message (e-mail, stockage), back office, chiffres clés (déjà sur l'accueil).
- **Critères d'acceptation** :
  - Étant donné la page d'accueil, quand le mécène clique sur « Nous soutenir », alors il arrive en 1 clic sur une page contenant un témoignage et le formulaire de contact.
  - Étant donné le formulaire de contact, quand un champ obligatoire est vide à la soumission, alors un message de validation s'affiche sans rien envoyer.
  - Étant donné le témoignage affiché, quand on lit la page, alors une mention indique qu'il est fictif.
- **Hypothèse de l'équipe couverte** : oui — « le mécène atteint le formulaire de contact en 1 clic depuis la page d'accueil ».
- **Codage estimé** : 9 minutes
- **Fichiers prévus** : `frontend/src/app/page.tsx` (câblage du bouton), `frontend/src/app/nous-soutenir/page.tsx` (nouveau), `frontend/src/app/nous-soutenir/page.module.css` (nouveau), `frontend/src/lib/validation.ts` (fonction de validation testable), `e2e/demo.spec.ts`
- **Tests unitaires prévus** : 1 à 2, sur la fonction de validation du formulaire (champs requis manquants).
- **Étapes ajoutées à la démo** : depuis l'accueil, cliquer sur « Nous soutenir », vérifier l'arrivée sur la page contenant le formulaire de contact.
- **Bilan** :
  - **Plan validé** le 2026-12-10 (« ok »), après un premier temps restant annoncé de 15 minutes jugé insuffisant, puis 30 minutes confirmées.
  - Durée de codage réelle : environ 1 minute, sans dépassement.
  - Critères d'acceptation : les 3 satisfaits (clic sur « Nous soutenir » → page `/nous-soutenir` avec témoignage et formulaire ; validation bloquant la soumission si un champ obligatoire est vide ; mention « Témoignage fictif, à titre d'exemple » affichée).
  - Rien n'est reporté sur le périmètre de cette itération.
  - Le harnais n'a rien bloqué ni refusé (aucune borne, `npm test` passant : 2 tests api + 2 tests frontend).
  - **Modifications** :
    - `frontend/src/lib/validation.ts` : fonction `validerFormulaireContact`, testable indépendamment du balisage — sert le critère de validation.
    - `frontend/src/lib/validation.test.ts` : 2 tests unitaires (champs manquants / champs valides) — DoD point 2.
    - `frontend/src/app/nous-soutenir/page.tsx` : nouvelle page avec témoignage fictif signalé et formulaire de contact contrôlé — sert les 3 critères.
    - `frontend/src/app/nous-soutenir/page.module.css` : styles de la page (contraste vérifié : bouton en encre/blanc plutôt que rouge-orangé/blanc, insuffisant en AA).
    - `frontend/src/app/page.tsx`, `frontend/src/app/page.module.css` : bouton « Nous soutenir » rendu cliquable (lien vers `/nous-soutenir`), suppression du style désactivé devenu inutile.
    - `e2e/demo.spec.ts` : étape de démo ajoutée (clic sur « Nous soutenir », vérification du champ e-mail du formulaire).

## Itération 4 : Un animateur ajoute un événement depuis un back office, et il apparaît aussitôt sur l'accueil, persistant en base

- **Temps restant annoncé avant cette itération** : le développeur indique une marge suffisante, sans donner de chiffre précis (« prend le temps qu'il faut, on a la marge »), le 2026-12-10 ~15:3x. Je garde le chrono pour mémoire et je respecte quand même l'alarme à 8 minutes de codage (poser la question, ne pas dépasser sans réponse).
- **❗️ Dépendance nouvelle** : l'API (actuellement sans aucune dépendance) a besoin d'un client Postgres (`pg`) pour persister les événements. Base `team03` déjà créée sur `postgres.internal`, vérifiée accessible (`postgres` / `postgres-dev-password`). Décision journalisée dans `adr.md`.
- **Dans le périmètre** :
  - Table `evenements` (titre, date, description) créée au démarrage de l'API si absente.
  - API : `GET /api/v1/evenements` (liste), `POST /api/v1/evenements` (créer, validation des champs requis).
  - Nouvelle page `frontend/src/app/back-office/page.tsx` : formulaire d'ajout d'un événement, appelle l'API.
  - Accueil (`frontend/src/app/page.tsx`) : affiche l'événement le plus récent venu de l'API au lieu de la donnée en dur (fallback si aucun événement en base).
- **Hors périmètre** (✂️) : authentification du back office (accès libre pour la démo), édition/suppression d'un événement, plusieurs événements affichés sur l'accueil, écran « Qui êtes-vous ? ».
- **Critères d'acceptation** :
  - Étant donné le back office, quand j'ajoute un événement avec titre, date et description, alors il est enregistré en base et une confirmation s'affiche.
  - Étant donné l'accueil, quand je le recharge après l'ajout, alors il affiche l'événement ajouté à la place de l'exemple en dur.
  - Étant donné le formulaire du back office, quand un champ obligatoire est vide à la soumission, alors un message de validation s'affiche sans rien enregistrer.
- **Hypothèse de l'équipe couverte** : aucune directement — répond au besoin de ne plus figer l'événement de l'accueil en dur.
- **Codage estimé** : 10 minutes (budget plein, l'API passe d'une fonction pure sans dépendance à un routeur connecté à Postgres)
- **Fichiers prévus** : `api/package.json` (ajout de `pg`), `api/src/db.ts` (nouveau, connexion + création de table), `api/src/routes.ts` (nouvelles routes, devient asynchrone), `api/src/routes.test.ts` (tests avec un client de base factice), `frontend/src/app/back-office/page.tsx` (nouveau), `frontend/src/app/back-office/page.module.css` (nouveau), `frontend/src/app/page.tsx` (fetch au lieu de la donnée en dur), `podman-compose.yml` (variables `DB_HOST`/`DB_NAME`/`DB_USER`/`DB_PASSWORD` pour l'api), `e2e/demo.spec.ts`
- **Tests unitaires prévus** : 2 à 3, sur le routeur (liste vide, ajout valide, champ obligatoire manquant), avec un client de base injecté (pas de vraie connexion dans les tests).
- **Étapes ajoutées à la démo** : depuis le back office, ajouter un événement ; revenir à l'accueil et vérifier qu'il s'affiche.
- **Bilan** :
  - **Plan validé** le 2026-12-10 (« ok »), après confirmation d'une marge de temps suffisante.
  - Durée de codage réelle : environ 2 minutes, sans dépassement.
  - Critères d'acceptation : les 3 satisfaits (ajout d'un événement via `POST /api/v1/evenements`, persisté en base et confirmé — vérifié par `curl` direct sur l'API, avec persistance confirmée par une deuxième lecture ; l'accueil appelle l'API côté client pour afficher le dernier événement ; un champ obligatoire manquant renvoie 400 avec le détail des erreurs, sans écriture en base).
  - **⚠️ Limite de vérification locale** : le routage par chemin (`/api/*` → 8081, le reste → 8080) n'existe qu'à la passerelle externe de la plateforme, injoignable depuis cette machine. L'appel `fetch("/api/v1/evenements")` fait par le navigateur ne peut donc pas être vérifié de bout en bout en local (`localhost:8080/api/...` répond 404, nginx ne proxyfie rien sur ce port) — l'API et le front ont été vérifiés séparément et fonctionnent chacun correctement. Le développeur doit confirmer depuis son navigateur, sur `$URL_PUBLIQUE`, que l'accueil affiche bien un événement ajouté depuis le back office.
  - La démo Playwright (`e2e/demo.spec.ts`) a été mise à jour mais pas rejouée localement, pour la même raison (`BASE_URL` par défaut cible `localhost:3000`, et `localhost:8080` ne proxyfie pas `/api/`) ; à rejouer avec `BASE_URL=$URL_PUBLIQUE npm run demo` une fois en ligne.
  - Le harnais n'a rien bloqué ni refusé (aucune borne, `npm test` passant : 5 tests api + 2 tests frontend).
  - **Modifications** :
    - `api/package.json` : ajoute la dépendance `pg` (première dépendance de l'API) et `@types/pg` en dev — décision journalisée dans `adr.md`.
    - `api/src/db.ts` : nouveau, connexion Postgres (`team03`), création de la table `evenements` au démarrage, implémentation de `EvenementsStore`.
    - `api/src/routes.ts` : routeur étendu (`GET`/`POST /api/v1/evenements`), devient asynchrone, le magasin d'événements lui est injecté (reste testable sans vraie base) — sert les 3 critères.
    - `api/src/routes.test.ts` : 3 tests supplémentaires sur la nouvelle logique (liste, validation, création), avec un magasin factice.
    - `api/src/server.ts` : lit le corps JSON des requêtes `POST`, connecte le routeur au magasin Postgres réel, initialise la table au démarrage.
    - `api/Dockerfile` : ajoute `npm ci --omit=dev` (l'API avait jusqu'ici zéro dépendance à installer).
    - `frontend/src/app/back-office/page.tsx`, `frontend/src/app/back-office/page.module.css` : nouvelle page, formulaire d'ajout d'événement avec validation et confirmation — sert les critères 1 et 3.
    - `frontend/src/app/page.tsx`, `frontend/src/app/page.module.css` : devient un composant client, va chercher le dernier événement via l'API au lieu de la donnée en dur, affiche un message si aucun événement — sert le critère 2.
    - `podman-compose.yml` : variables `DB_HOST`/`DB_NAME`/`DB_USER`/`DB_PASSWORD` pour le service `api`.
    - `.env.example` : documente les nouvelles variables lues par `api/src/db.ts`.
    - `adr.md` : entrée sur le choix de Postgres pour la persistance des événements.
    - `e2e/demo.spec.ts` : étapes d'ajout d'un événement et de vérification sur l'accueil (pas rejouées localement, voir ⚠️ ci-dessus).

## À venir

1. Persistance réelle du formulaire de contact (stockage ou envoi), si le temps le permet.
2. Écran « Qui êtes-vous ? » (sélection de persona sans connexion), à introduire quand le back office rend un écran dépendant d'un rôle nécessaire.
3. Relecture d'accessibilité AA plus complète (contrastes, FALC) si le temps le permet.
5. Itération de stabilisation finale pour le pitch, dès que le temps restant ne permet plus qu'une seule itération.
