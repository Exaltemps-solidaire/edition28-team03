import { describe, expect, it } from "vitest";
import { router, type Evenement, type EvenementsStore } from "./routes.ts";

function storeFactice(initial: Evenement[] = []): EvenementsStore {
  let evenements = initial;
  let prochainId = evenements.length + 1;
  return {
    async lister() {
      return evenements;
    },
    async creer(evenement) {
      const nouveau = { id: prochainId++, ...evenement };
      evenements = [nouveau, ...evenements];
      return nouveau;
    },
  };
}

describe("router", () => {
  it("répond 200 sur les deux routes de santé", async () => {
    const store = storeFactice();
    expect((await router("GET", "/health", undefined, store)).statut).toBe(200);
    expect((await router("GET", "/sante?x=1", undefined, store)).statut).toBe(200);
  });

  it("répond 404 sur une route inconnue ou une méthode non prévue", async () => {
    const store = storeFactice();
    expect((await router("GET", "/api/v1/inconnue", undefined, store)).statut).toBe(404);
    expect((await router("POST", "/health", undefined, store)).statut).toBe(404);
  });

  it("liste les événements enregistrés", async () => {
    const store = storeFactice([
      { id: 1, titre: "Foot", date: "Lundi", description: "Entraînement" },
    ]);
    const reponse = await router("GET", "/api/v1/evenements", undefined, store);
    expect(reponse.statut).toBe(200);
    expect(reponse.corps).toHaveLength(1);
  });

  it("refuse un événement avec un champ obligatoire manquant", async () => {
    const store = storeFactice();
    const reponse = await router(
      "POST",
      "/api/v1/evenements",
      { date: "Lundi", description: "Entraînement" },
      store,
    );
    expect(reponse.statut).toBe(400);
  });

  it("crée un événement valide", async () => {
    const store = storeFactice();
    const reponse = await router(
      "POST",
      "/api/v1/evenements",
      { titre: "Foot", date: "Lundi", description: "Entraînement" },
      store,
    );
    expect(reponse.statut).toBe(201);
    expect((reponse.corps as Evenement).titre).toBe("Foot");
  });
});
