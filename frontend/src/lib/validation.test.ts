import { describe, expect, it } from "vitest";
import { validerFormulaireContact } from "./validation";

describe("validerFormulaireContact", () => {
  it("signale les champs obligatoires manquants", () => {
    const erreurs = validerFormulaireContact({
      type: "",
      nom: "",
      organisation: "",
      email: "",
      message: "",
    });
    expect(erreurs.type).toBeDefined();
    expect(erreurs.nom).toBeDefined();
    expect(erreurs.email).toBeDefined();
  });

  it("ne signale aucune erreur quand les champs obligatoires sont remplis", () => {
    const erreurs = validerFormulaireContact({
      type: "mecene",
      nom: "Camille",
      organisation: "",
      email: "camille@example.com",
      message: "Je souhaite soutenir Phénix.",
    });
    expect(Object.keys(erreurs)).toHaveLength(0);
  });
});
