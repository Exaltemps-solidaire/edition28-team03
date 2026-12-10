export type Persona = {
  id: string;
  nom: string;
  role: string;
  description: string;
  destination: string;
};

export const personas: Persona[] = [
  {
    id: "tresoriere",
    nom: "Camille",
    role: "Trésorière",
    description:
      "Met à jour le site et publie les événements depuis le back office.",
    destination: "/back-office",
  },
  {
    id: "mecene",
    nom: "Julien",
    role: "Mécène",
    description:
      "Visite le site pour évaluer l'association avant d'en devenir partenaire.",
    destination: "/",
  },
];

export function trouverPersona(id: string | null | undefined): Persona | undefined {
  return personas.find((persona) => persona.id === id);
}
