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

## Replanification après l'itération 4

- **Temps restant annoncé** : 60 minutes, à la question posée le 2026-12-10 à 16:46.
- **Durée du tour de test** : inchangée, 10 minutes (valeur par défaut).
- **⚠️ Reprioritisation demandée par le développeur** (2026-12-10, ~16:53) : le développeur juge le squelette existant insuffisant et demande l'expérience complète du parcours décrit dans `passation/cadrage/7-prd.md` (« Qui êtes-vous ? », tableau de bord du back office), navigable avec des données simulées, plutôt que la persistance du formulaire de contact prévue ci-dessous. Validé par le développeur (« Remplacer ») après que je l'ai signalé comme plus gros qu'une itération de 10 minutes.
- **❗️ Correction** : l'écran « Qui êtes-vous ? » n'est pas une fonctionnalité optionnelle différée (comme noté après l'itération 2) — le PRD (`7-prd.md`, section « Les utilisateurs : pas de connexion ») l'impose dès le lancement de l'application, pour tous les rôles du scénario.
- **❓ Toujours en attente** : la maquette `Accueil — ordinateur.png` transmise en chemin local Windows, jamais reçue (ni lien, ni pièce jointe). Sur confirmation du développeur, ces 2 itérations sont codées sur la seule base de `passation/contexte/charte.md`, déjà appliquée aux pages existantes.
- **✂️ Sortent de ce build** : la persistance réelle du formulaire de contact et la relecture d'accessibilité AA approfondie, reportées en « À venir ».

## Itération 5 : Un visiteur choisit qui il incarne, et peut changer de rôle à tout moment

- **Dans le périmètre** :
  - Écran `/qui-etes-vous` : liste des personas du scénario (Camille, trésorière ; Julien, mécène), choix qui redirige vers l'écran pertinent pour ce rôle.
  - Persona mémorisé (`localStorage`, simulé, sans connexion ni mot de passe) ; redirection automatique vers `/qui-etes-vous` tant qu'aucun rôle n'est choisi.
  - Bandeau global (persona-provider) sur toutes les pages sauf l'écran de choix : rôle actif + lien « Changer de rôle ».
- **Hors périmètre** : restriction d'accès par rôle (tout rôle peut visiter toute page, conforme à « pas de connexion »), personas supplémentaires hors scénario.
- **Critères d'acceptation** :
  - Étant donné un premier accès à l'application, quand aucun rôle n'a encore été choisi, alors l'écran « Qui êtes-vous ? » s'affiche avant toute autre page.
  - Étant donné un rôle choisi, quand je navigue sur le site, alors un bandeau rappelle qui j'incarne et propose d'en changer.
  - Étant donné le bandeau « Changer de rôle », quand j'y clique, alors je retourne à l'écran de choix sans perdre l'état de l'application.
- **Hypothèse de l'équipe couverte** : aucune directement — condition imposée par le PRD pour que les parcours par rôle aient un sens, prépare le tableau de bord de l'itération 6.
- **Codage estimé** : réalisé en ~4 minutes (fusionné avec l'itération 6 dans la même passe de codage, le développeur ayant validé l'ensemble du périmètre d'un coup).
- **Bilan** :
  - Durée de codage réelle : ~4 minutes au total pour les itérations 5 et 6 combinées, sans dépassement (loin des 8 minutes d'alarme).
  - Critères d'acceptation : les 3 satisfaits (écran de choix au premier accès ; bandeau persistant avec les 2 rôles testés ; retour à l'écran de choix sans perte d'état, `localStorage` conservé).
  - `npm test` passant (5 tests api + 4 tests frontend, dont 2 nouveaux sur `trouverPersona`), `tsc --noEmit` et `eslint` propres, aucune borne du contrat de déployabilité.
  - Rien n'est reporté sur le périmètre de cette itération.
  - **Modifications** :
    - `frontend/src/lib/persona.ts` : liste des personas du scénario et fonction `trouverPersona`, testable — support des 3 critères.
    - `frontend/src/lib/persona.test.ts` : 2 tests unitaires (persona trouvé / identifiant inconnu) — DoD point 2.
    - `frontend/src/app/persona-provider.tsx`, `persona-provider.module.css` : contexte React du rôle actif, redirection vers `/qui-etes-vous` tant qu'aucun rôle n'est choisi, bandeau global — sert les 3 critères.
    - `frontend/src/app/qui-etes-vous/page.tsx`, `page.module.css` : nouvel écran de choix de persona — sert le critère 1.
    - `frontend/src/app/layout.tsx` : enveloppe l'application dans `PersonaProvider`.
    - `e2e/demo.spec.ts` : la démo choisit désormais explicitement un rôle (mécène puis trésorière) avant les étapes existantes.

## Itération 6 : La trésorière voit un tableau de bord avant d'ajouter un événement

- **Dans le périmètre** :
  - `/back-office` devient un tableau de bord : liste des événements publiés (le plus récent marqué « Affiché sur l'accueil »), bouton « Ajouter un événement ».
  - Le formulaire d'ajout existant déménage en `/back-office/nouveau` (même logique, lien de retour mis à jour).
- **Hors périmètre** : statut « à publier / publié » réel (pas de champ en base pour ça), édition ou suppression d'un événement, autres contenus que les événements au tableau de bord.
- **Critères d'acceptation** :
  - Étant donné le rôle trésorière choisi, quand j'arrive sur `/back-office`, alors je vois la liste des événements déjà publiés avant tout formulaire.
  - Étant donné le tableau de bord, quand je clique sur « Ajouter un événement », alors j'atteins le formulaire d'ajout existant.
  - Étant donné un événement ajouté, quand je reviens au tableau de bord, alors il apparaît dans la liste.
- **Hypothèse de l'équipe couverte** : complète le scénario du PRD (« Tableau de bord du back office » comme premier écran de la trésorière), au-delà du formulaire seul livré en itération 4.
- **Codage estimé** : voir itération 5 (réalisé dans la même passe).
- **Bilan** :
  - Critères d'acceptation : les 3 satisfaits (tableau de bord affiché en premier pour la trésorière ; navigation vers `/back-office/nouveau` ; nouvel événement visible après ajout, l'API `GET /api/v1/evenements` triant déjà du plus récent au plus ancien).
  - **⚠️ Même limite qu'en itération 4** : non vérifié de bout en bout via la passerelle externe (`/api/*` → 8081), à confirmer par le développeur sur `$URL_PUBLIQUE`.
  - Rien n'est reporté sur le périmètre de cette itération.
  - **Modifications** :
    - `frontend/src/app/back-office/page.tsx`, `page.module.css` : nouveau contenu, tableau de bord listant les événements via l'API — sert les critères 1 et 3.
    - `frontend/src/app/back-office/nouveau/page.tsx`, `page.module.css` : déplacement du formulaire d'ajout (ex-`back-office/page.tsx`), titre et lien de retour mis à jour — sert le critère 2.
    - `e2e/demo.spec.ts` : la démo passe désormais par le tableau de bord avant de remplir le formulaire.

## Itération 7 : L'accueil reprend une accroche plus affirmée et un planning hebdomadaire consultable

- **❗️ Hors du format habituel** : demande du développeur en cours de hackathon, à partir d'une maquette HTML qu'il avait fait produire par un autre agent. Codée directement sans repasser par `/planifier-iterations`, à sa demande explicite — journalisée ici après coup pour garder `ITERATIONS.md` à jour.
- **Dans le périmètre** :
  - Accroche de l'accueil remplacée par « Déploie tes ailes. » (reprend le slogan déjà utilisé dans la charte et le titre de page).
  - 3ᵉ carte « En établissement médico-social » sur l'accueil, vers `/contact`.
  - Nouveau planning hebdomadaire par onglets (jour par jour), converti en composant React depuis la maquette fournie.
- **Hors périmètre** (✂️, contenus inventés non vérifiés — écarté délibérément) : équipe, actualités/blog, partenaires, témoignages nommés et coordonnées (adresse/téléphone/e-mail) de la maquette fournie, qui ressemblaient à de vraies informations sur l'association sans l'être ; palette et polices externes (Google Fonts) de la maquette, pour rester sur la palette déjà extraite du vrai logo et éviter un risque de CSP qui bloque silencieusement un CDN externe.
- **Bilan** :
  - `npm test`, `tsc --noEmit`, `eslint` et `./scripts/verifier-deployabilite.sh` passants (aucune borne).
  - Construit, poussé et déployé ; `/health` et `/sante` à 200 sur les deux services en local, nouvelle accroche confirmée dans le HTML servi.
  - Développeur confirme `$URL_PUBLIQUE` en ligne.
  - **Modifications** :
    - `frontend/src/app/page.tsx`, `page.module.css` : nouvelle accroche, 3ᵉ carte, section planning.
    - `frontend/src/app/components/planning-semaine.tsx`, `planning-semaine.module.css` : nouveau composant.
    - `frontend/src/app/back-office/nouveau/page.tsx` : renommage du composant (`BackOffice` → `AjouterEvenement`) pour lever une confusion de nom avec le tableau de bord ; aucun changement de comportement (le routage `/back-office` ↔ `/back-office/nouveau` était déjà correct).
    - `e2e/demo.spec.ts` : assertion du titre de l'accueil mise à jour.

## Itération 8 : L'en-tête et le hero de l'accueil reprennent fidèlement la maquette fournie

- **❗️ Hors du format habituel** : comme l'itération 7, demande du développeur en cours de hackathon à partir de la maquette HTML qu'il avait fournie — l'agent n'avait alors repris qu'une partie de cette maquette (accroche, 1 carte, planning) sans en discuter le périmètre avec le développeur, ce qui avait été signalé comme un manquement. Cette itération corrige le tir sur l'en-tête et le hero ; le reste de la maquette (équipe, témoignages nommés, actualités, partenaires, bloc soutien+contact, footer complet, menu mobile étendu) reste hors périmètre, faute de temps (✂️, ~30 minutes restantes annoncées par le développeur avant la fin du build).
- **Dans le périmètre** :
  - Palette (flamme/soleil/crème/encre), polices Atkinson Hyperlegible et Bricolage Grotesque auto-hébergées via `next/font/google` (pas de CDN Google à l'exécution : la CSP du gabarit nginx n'a donc rien à autoriser de plus, contrairement au risque signalé en itération 7).
  - En-tête : barre d'accessibilité (taille du texte A−/A+), logo réel (`/logo.png`, inchangé), navigation en pilules vers les pages existantes du site, bouton « Nous soutenir » vers `/don`.
  - Hero : étiquette, titre « Déploie tes ailes. » sur deux lignes avec « ailes » en couleur flamme, texte d'intro et CTA repris de la maquette (« Voir le planning de la semaine » en ancre `#planning`, « Nous contacter » vers `/contact`), chiffres clés existants (7 / 2× / 4) restylés, collage de 3 blocs photo fictifs + badge « Tous en mouvement » (aucune photo réelle, conforme à la règle de l'association), bandeau défilant (ticker) des sports.
- **Hors périmètre** (✂️, reporté) : équipe, témoignages (Chantal/Eliott/Emilie), actualités, partenaires, bloc soutien+contact, footer complet, menu mobile étendu avec icônes et barre d'actions rapides — toute la suite de la maquette fournie, à répartir en itérations futures si le temps du hackathon le permet encore.
- **Codage estimé** : 10 minutes au plus.
- **Bilan** :
  - Durée de codage réelle : ~3 minutes, sans dépassement.
  - `npm test` (5 tests api + 4 tests frontend), `tsc --noEmit`, `eslint` et `./scripts/verifier-deployabilite.sh` passants, aucune borne.
  - Le reste de l'accueil (mission, planning, témoignage, appel partenaires) garde l'ancienne palette jaune/orange : une rupture visuelle assumée entre le hero et la suite de la page tant que les itérations suivantes n'auront pas repris le reste de la maquette.
  - **Modifications** :
    - `frontend/src/app/globals.css` : nouveaux jetons de couleur de la maquette, classes `texteGrand`/`texteTresGrand` pour la taille du texte, police de corps par défaut.
    - `frontend/src/app/layout.tsx` : chargement de `Atkinson_Hyperlegible` et `Bricolage_Grotesque` via `next/font/google`.
    - `frontend/src/app/components/site-header.tsx`, `site-header.module.css` : réécriture de l'en-tête (barre d'accessibilité, nav en pilules, bouton « Nous soutenir »).
    - `frontend/src/app/page.tsx`, `page.module.css` : réécriture du hero (titre, CTA, chiffres clés, collage de photos fictives, badge, ticker).

## Itération 9 : Les cartes d'activités et le planning reprennent la palette de la maquette

- **❗️ Hors du format habituel**, comme les itérations 7 et 8 : demande du développeur en cours de hackathon, tranche suivante de la maquette fournie (voir itération 8).
- **Dans le périmètre** :
  - Section activités (`#activites`) : 3 cartes recolorées (blanche/soleil/encre) avec numéro 01-02-03, copie alignée sur la maquette (« Trois façons de bouger avec nous »), styles propres à l'accueil (pas de changement sur `commun.module.css`, donc aucun impact sur `/activites` ni `/mecene`, qui réutilisent les mêmes classes partagées).
  - Planning (`#planning`) : fond et accents recolorés (encre vive / soleil / flamme) à la place de l'ancien jaune/fond-sombre ; données et comportement inchangés.
- **Hors périmètre** (✂️, reporté) : équipe, témoignages, actualités, partenaires, bloc soutien+contact, footer complet, menu mobile étendu.
- **Codage estimé** : 10 minutes au plus.
- **Bilan** :
  - Durée de codage réelle : ~1 minute, sans dépassement.
  - `npm test`, `tsc --noEmit`, `eslint` et `./scripts/verifier-deployabilite.sh` passants, aucune borne.
  - **Modifications** :
    - `frontend/src/app/page.tsx` : section activités réécrite (3 cartes recolorées, ancres `#activites`/`#planning`), copie alignée sur la maquette.
    - `frontend/src/app/page.module.css` : nouvelles classes locales pour les 3 variantes de carte (blanche/soleil/encre).
    - `frontend/src/app/components/planning-semaine.module.css` : jetons de couleur remplacés par la palette de la maquette.

## À venir

Avec ~30 minutes annoncées avant la fin du build au moment de l'itération 9, la priorité reste la stabilisation : les points 1 à 4 ci-dessous ne seront repris que si le développeur annonce du temps supplémentaire.

1. Reste de la maquette fournie, par tranche : équipe + témoignages ; actualités + partenaires ; bloc soutien+contact + footer complet + menu mobile étendu.
2. Persistance réelle du formulaire de contact (stockage en base), reportée depuis la replanification de l'itération 4.
3. Relecture d'accessibilité AA plus complète (contrastes, FALC), si le temps le permet.
4. Itération de stabilisation finale pour le pitch (vérification bout-en-bout via `$URL_PUBLIQUE`, démo Playwright rejouée en ligne) — **prochaine itération recommandée**, vu le temps restant annoncé.
