// Routage de l'API : une fonction testable sans démarrer de serveur ni de vraie base,
// le magasin d'événements lui est injecté (voir db.ts pour l'implémentation Postgres).
// Le proxy d'entrée envoie /api/... à ce service sans retirer le préfixe : les routes métier
// se déclarent donc sous /api/v1/... ; /health et /sante restent à la racine (port 8081).

export type Evenement = {
  id: number;
  titre: string;
  date: string;
  description: string;
};

export type NouvelEvenement = Omit<Evenement, "id">;

export type EvenementsStore = {
  lister(): Promise<Evenement[]>;
  creer(evenement: NouvelEvenement): Promise<Evenement>;
};

export type Reponse = { statut: number; corps?: unknown };

function validerEvenement(corps: unknown): string[] {
  const erreurs: string[] = [];
  const c = (corps ?? {}) as Record<string, unknown>;
  if (typeof c.titre !== "string" || !c.titre.trim()) erreurs.push("titre");
  if (typeof c.date !== "string" || !c.date.trim()) erreurs.push("date");
  if (typeof c.description !== "string" || !c.description.trim()) erreurs.push("description");
  return erreurs;
}

export async function router(
  methode: string,
  url: string,
  corpsRequete: unknown,
  store: EvenementsStore,
): Promise<Reponse> {
  const chemin = new URL(url, "http://api").pathname;

  if (methode === "GET" && (chemin === "/health" || chemin === "/sante")) {
    return { statut: 200, corps: { status: "ok" } };
  }

  if (methode === "GET" && chemin === "/api/v1/evenements") {
    return { statut: 200, corps: await store.lister() };
  }

  if (methode === "POST" && chemin === "/api/v1/evenements") {
    const erreurs = validerEvenement(corpsRequete);
    if (erreurs.length > 0) {
      return { statut: 400, corps: { erreurs } };
    }
    const evenement = await store.creer(corpsRequete as NouvelEvenement);
    return { statut: 201, corps: evenement };
  }

  return { statut: 404 };
}
