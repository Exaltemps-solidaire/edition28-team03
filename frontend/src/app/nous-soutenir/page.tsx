"use client";

import { useState } from "react";
import Link from "next/link";
import { validerFormulaireContact, type ContactForm, type ContactFormErrors } from "@/lib/validation";
import styles from "./page.module.css";

const formInitial: ContactForm = { nom: "", email: "", message: "" };

export default function NousSoutenir() {
  const [form, setForm] = useState<ContactForm>(formInitial);
  const [erreurs, setErreurs] = useState<ContactFormErrors>({});
  const [envoye, setEnvoye] = useState(false);

  function soumettre(evenement: React.FormEvent) {
    evenement.preventDefault();
    const nouvellesErreurs = validerFormulaireContact(form);
    setErreurs(nouvellesErreurs);
    if (Object.keys(nouvellesErreurs).length === 0) {
      setEnvoye(true);
    }
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.titre}>Nous soutenir</h1>

      <article className={styles.temoignage}>
        <p className={styles.temoignageTexte}>
          « Grâce à Phénix, mon fils a retrouvé le plaisir de faire du sport
          chaque semaine, entouré d&apos;une équipe qui connaît ses besoins. »
        </p>
        <p className={styles.temoignageMention}>
          Témoignage fictif, à titre d&apos;exemple.
        </p>
      </article>

      {envoye ? (
        <p className={styles.confirmation}>
          Merci, votre message a bien été pris en compte.
        </p>
      ) : (
        <form className={styles.formulaire} onSubmit={soumettre} noValidate>
          <div className={styles.champ}>
            <label htmlFor="nom">Nom</label>
            <input
              id="nom"
              value={form.nom}
              onChange={(e) => setForm({ ...form, nom: e.target.value })}
            />
            {erreurs.nom && <p className={styles.erreur}>{erreurs.nom}</p>}
          </div>
          <div className={styles.champ}>
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {erreurs.email && <p className={styles.erreur}>{erreurs.email}</p>}
          </div>
          <div className={styles.champ}>
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {erreurs.message && <p className={styles.erreur}>{erreurs.message}</p>}
          </div>
          <button type="submit" className={styles.bouton}>
            Envoyer
          </button>
        </form>
      )}

      <Link href="/">Retour à l&apos;accueil</Link>
    </div>
  );
}
