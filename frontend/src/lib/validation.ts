export type ContactForm = {
  nom: string;
  email: string;
  message: string;
};

export type ContactFormErrors = Partial<Record<keyof ContactForm, string>>;

export function validerFormulaireContact(form: ContactForm): ContactFormErrors {
  const erreurs: ContactFormErrors = {};

  if (!form.nom.trim()) {
    erreurs.nom = "Le nom est obligatoire.";
  }
  if (!form.email.trim()) {
    erreurs.email = "L'e-mail est obligatoire.";
  }
  if (!form.message.trim()) {
    erreurs.message = "Le message est obligatoire.";
  }

  return erreurs;
}
