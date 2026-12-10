"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

type FormulaireEvenement = { titre: string; date: string; description: string };

const formInitial: FormulaireEvenement = { titre: "", date: "", description: "" };

export default function AjouterEvenement() {
  const [form, setForm] = useState<FormulaireEvenement>(formInitial);
  const [erreurs, setErreurs] = useState<string[]>([]);
  const [confirmation, setConfirmation] = useState(false);

  async function soumettre(evenement: React.FormEvent) {
    evenement.preventDefault();
    setConfirmation(false);
    const reponse = await fetch("/api/v1/evenements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (reponse.status === 400) {
      const corps = (await reponse.json()) as { erreurs?: string[] };
      setErreurs(corps.erreurs ?? []);
      return;
    }
    setErreurs([]);
    setConfirmation(true);
    setForm(formInitial);
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.titre}>Ajouter un événement</h1>

      {confirmation && (
        <p className={styles.confirmation}>
          Événement enregistré, il apparaît désormais sur l&apos;accueil.
        </p>
      )}

      <form className={styles.formulaire} onSubmit={soumettre} noValidate>
        <div className={styles.champ}>
          <label htmlFor="titre">Titre</label>
          <input
            id="titre"
            value={form.titre}
            onChange={(e) => setForm({ ...form, titre: e.target.value })}
          />
          {erreurs.includes("titre") && (
            <p className={styles.erreur}>Le titre est obligatoire.</p>
          )}
        </div>
        <div className={styles.champ}>
          <label htmlFor="date">Date</label>
          <input
            id="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          {erreurs.includes("date") && (
            <p className={styles.erreur}>La date est obligatoire.</p>
          )}
        </div>
        <div className={styles.champ}>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          {erreurs.includes("description") && (
            <p className={styles.erreur}>La description est obligatoire.</p>
          )}
        </div>
        <button type="submit" className={styles.bouton}>
          Enregistrer
        </button>
      </form>

      <Link href="/back-office">Retour au tableau de bord</Link>
    </div>
  );
}
