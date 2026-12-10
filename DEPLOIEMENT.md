# Déploiement — Phénix

Site vitrine de l'association Phénix (sport et loisirs adaptés, Pays d'Aix), pour redonner confiance aux mécènes et établissements qui le visitent. Un back office de mise à jour sans code pour la trésorière est prévu dans une itération ultérieure.

## Services

- `frontend/` : export statique Next.js servi par nginx, port 80 du conteneur (8080 publié). Service exposé au public.
- `api/` : Node sans dépendance, port 8081 (publié). Routes métier sous `/api/v1/...`, `/health` et `/sante` à la racine.

## Services externes appelés

Aucun pour l'instant : la page d'accueil n'affiche que des données d'exemple en dur, aucun appel à une base, à un modèle d'IA ou à un service tiers.

## Connu comme fragile ou inachevé

- Le bouton « Nous soutenir » de la page d'accueil est affiché mais pas encore câblé (prévu à l'itération suivante).
- Aucune donnée n'est persistée : l'événement affiché est codé en dur dans le front.
- Pas encore de back office, de formulaire de contact, ni d'écran de sélection de rôle.

## Contact

- Équipe : Équipe 03 (hackathon eXaltemps Solidaire).
- Association : Phénix — coordonnées à demander à l'équipe de cadrage, non reprises ici pour éviter toute donnée personnelle dans le dépôt.
