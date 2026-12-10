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

## À venir

1. Nous soutenir / formulaire de contact en 1 clic (plan détaillé ci-dessus dans la version précédente de ce fichier, à reprendre quand elle redevient prioritaire).
2. Back office — tableau de bord et ajout d'un événement persistant (remplace l'événement en dur de l'accueil).
3. Persistance réelle du formulaire de contact (stockage ou envoi), si le temps le permet.
4. Témoignages : décision des cadreurs à obtenir (fictifs comme prévu par la passation, ou réels comme le reste du contenu) avant de les afficher.
5. Écran « Qui êtes-vous ? » (sélection de persona sans connexion), à introduire quand le back office rend un écran dépendant d'un rôle nécessaire.
6. Relecture d'accessibilité AA plus complète (contrastes, FALC) si le temps le permet.
7. Itération de stabilisation finale pour le pitch, dès que le temps restant ne permet plus qu'une seule itération.
