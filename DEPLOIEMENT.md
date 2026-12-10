# Déploiement — Phénix

Site vitrine de l'association Phénix (sport et loisirs adaptés, Pays d'Aix), pour redonner confiance aux mécènes et établissements qui le visitent. Un back office de mise à jour sans code pour la trésorière est prévu dans une itération ultérieure.

## Services

- `frontend/` : export statique Next.js servi par nginx, port 80 du conteneur (8080 publié). Service exposé au public. La page d'accueil et le back office vont chercher leurs données côté client, en chemin relatif (`/api/v1/...`).
- `api/` : Node, port 8081 (publié). Routes métier sous `/api/v1/...`, `/health` et `/sante` à la racine. Dépend de `pg` pour la persistance.

## Services externes appelés

- Postgres (`postgres.internal`, base `team03`) : persistance des événements (table `evenements`, créée au démarrage de l'API si absente). Identifiants dans `podman-compose.yml` (constantes du gabarit de la plateforme, pas des secrets d'équipe).

## Connu comme fragile ou inachevé

- Pas d'authentification sur le back office (`/back-office`) : accès libre, volontairement, pour la démo du hackathon.
- Le formulaire de contact (page « Nous soutenir ») ne fait qu'une validation côté client, rien n'est envoyé ni stocké.
- Un seul événement affiché sur l'accueil (le plus récemment ajouté), pas de calendrier complet.
- Pas encore d'écran de sélection de rôle (« Qui êtes-vous ? »).

## Contact

- Équipe : Équipe 03 (hackathon eXaltemps Solidaire).
- Association : Phénix — coordonnées à demander à l'équipe de cadrage, non reprises ici pour éviter toute donnée personnelle dans le dépôt.
