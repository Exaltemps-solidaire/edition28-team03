# Architecture Decision Record (ADR)

Journal des décisions d'architecture prises pendant le hackathon (dépendance nouvelle, stockage, pattern structurant).

Une entrée par décision, ajoutée à la fin, au format :

```
### AAAA-MM-JJ — <titre court>

- **Décision** : ce qui a été choisi
- **Contexte** : le problème à résoudre
- **Alternatives envisagées** : les autres options, et pourquoi elles sont écartées
- **Conséquences** : les compromis acceptés
```

Le fichier est un journal : on ajoute, on ne réécrit pas. Pour revenir sur une décision, une nouvelle entrée le dit explicitement.

---

## Décisions

### 2026-12-10 — Persistance des événements via Postgres (`pg`)

- **Décision** : l'API gagne sa première dépendance, `pg`, pour se connecter à la base `team03` déjà provisionnée par la plateforme, et y persister les événements (table `evenements`, créée au démarrage si absente).
- **Contexte** : itération 4, remplacer l'événement en dur de l'accueil par un événement réellement ajouté par un animateur depuis un back office.
- **Alternatives envisagées** : stockage en mémoire dans le processus API (perdu à chaque redéploiement, inutilisable pour une démo qui dure jusqu'au pitch) ; fichier JSON sur le disque du conteneur (perdu au redémarrage du conteneur, aucun avantage sur Postgres qui est déjà fourni par la plateforme).
- **Conséquences** : l'API n'est plus une fonction pure sans dépendance ; le routeur reste testable en injectant un magasin factice (`EvenementsStore`), la vraie connexion Postgres n'est utilisée qu'au démarrage du serveur (`api/src/db.ts`), jamais dans les tests.
