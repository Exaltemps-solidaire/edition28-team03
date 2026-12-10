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

## Itération 2 : Depuis l'accueil, le mécène atteint le formulaire de contact en 1 clic

- **Dans le périmètre** :
  - Câblage du bouton « Nous soutenir » de l'accueil vers une nouvelle page unique.
  - Nouvelle page (`frontend/src/app/nous-soutenir/page.tsx`) : chiffres clés factices, témoignage **explicitement signalé comme fictif**, et le formulaire de contact en section de la même page (pas de navigation supplémentaire).
  - Validation de base du formulaire (champs requis), dans une fonction testable séparée du balisage.
- **Hors périmètre** : envoi réel du message (e-mail, stockage), back office, ajout d'événement.
- **Critères d'acceptation** :
  - Étant donné la page d'accueil, quand le mécène clique sur « Nous soutenir », alors il arrive en 1 clic sur une page contenant les chiffres clés, le témoignage et le formulaire de contact.
  - Étant donné le formulaire de contact, quand un champ obligatoire est vide à la soumission, alors un message de validation s'affiche sans rien envoyer.
  - Étant donné le témoignage affiché, quand on lit la page, alors une mention indique qu'il est fictif.
- **Hypothèse de l'équipe couverte** : oui — « le mécène atteint le formulaire de contact en 1 clic depuis la page d'accueil » (mesure directe, sous réserve de la fusion des deux écrans, voir point ⚠️ ci-dessus).
- **Codage estimé** : 9 minutes
- **Fichiers prévus** : `frontend/src/app/page.tsx` (câblage du bouton), `frontend/src/app/nous-soutenir/page.tsx` (nouveau), `frontend/src/lib/validation.ts` (fonction de validation testable), `frontend/src/app/globals.css` (ajustements)
- **Tests unitaires prévus** : 1 à 2, sur la fonction de validation du formulaire (champs requis manquants).
- **Étapes ajoutées à la démo** : depuis l'accueil, cliquer sur « Nous soutenir », vérifier l'arrivée sur la page contenant le formulaire de contact.
- **Bilan** : _à remplir en fin d'itération (durée de codage réelle, dépassement éventuel, fait, reporté, modifications fichier par fichier)_

## À venir

1. Back office — tableau de bord et ajout d'un événement persistant (remplace l'événement en dur de l'accueil).
2. Persistance réelle du formulaire de contact (stockage ou envoi), si le temps le permet.
3. Écran « Qui êtes-vous ? » (sélection de persona sans connexion), à introduire quand le back office rend un écran dépendant d'un rôle nécessaire.
4. Relecture d'accessibilité AA plus complète (contrastes, FALC) si le temps le permet.
5. Itération de stabilisation finale pour le pitch, dès que le temps restant ne permet plus qu'une seule itération.
