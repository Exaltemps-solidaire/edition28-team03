export type TypeContact = "" | "mecene" | "etablissement" | "entreprise" | "autre";

export type ContactForm = {
  type: TypeContact;
  nom: string;
  organisation: string;
  email: string;
  message: string;
};

export type ContactFormErrors = Partial<Record<"type" | "nom" | "email", string>>;

export function validerFormulaireContact(form: ContactForm): ContactFormErrors {
  const erreurs: ContactFormErrors = {};

  if (!form.type) {
    erreurs.type = "Merci de préciser qui vous êtes.";
  }
  if (!form.nom.trim()) {
    erreurs.nom = "Le nom est obligatoire.";
  }
  if (!form.email.trim()) {
    erreurs.email = "L'e-mail est obligatoire.";
  }

  return erreurs;
}
