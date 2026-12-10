import { describe, expect, it } from "vitest";
import { validerFormulaireContact } from "./validation";

describe("validerFormulaireContact", () => {
  it("signale les champs obligatoires manquants", () => {
    const erreurs = validerFormulaireContact({ nom: "", email: "", message: "" });
    expect(erreurs.nom).toBeDefined();
    expect(erreurs.email).toBeDefined();
    expect(erreurs.message).toBeDefined();
  });

  it("ne signale aucune erreur quand tous les champs sont remplis", () => {
    const erreurs = validerFormulaireContact({
      nom: "Camille",
      email: "camille@example.com",
      message: "Je souhaite soutenir Phénix.",
    });
    expect(Object.keys(erreurs)).toHaveLength(0);
  });
});
