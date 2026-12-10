import { describe, expect, it } from "vitest";
import { trouverPersona } from "./persona";

describe("trouverPersona", () => {
  it("retrouve un persona connu par son identifiant", () => {
    const persona = trouverPersona("tresoriere");
    expect(persona?.role).toBe("Trésorière");
  });

  it("ne retourne rien pour un identifiant inconnu ou absent", () => {
    expect(trouverPersona("inconnu")).toBeUndefined();
    expect(trouverPersona(null)).toBeUndefined();
  });
});
