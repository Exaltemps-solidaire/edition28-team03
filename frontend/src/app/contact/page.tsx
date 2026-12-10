"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  validerFormulaireContact,
  type ContactForm,
  type ContactFormErrors,
} from "@/lib/validation";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import commun from "../components/commun.module.css";
import styles from "./page.module.css";

const formInitial: ContactForm = {
  type: "",
  nom: "",
  organisation: "",
  email: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState<ContactForm>(formInitial);
  const [erreurs, setErreurs] = useState<ContactFormErrors>({});
  const router = useRouter();

  function soumettre(evenement: FormEvent) {
    evenement.preventDefault();
    const nouvellesErreurs = validerFormulaireContact(form);
    setErreurs(nouvellesErreurs);
    if (Object.keys(nouvellesErreurs).length === 0) {
      router.push("/confirmation");
    }
  }

  return (
    <div className={commun.page}>
      <SiteHeader />
      <div className={commun.contenu}>
        <Link href="/mecene" className={commun.retour}>
          ← Retour
        </Link>

        <div className={commun.pageHero}>
          <h1>Parlons de votre projet</h1>
          <p>La trésorière de Phénix vous répond sous 48 h ouvrées.</p>
        </div>

        <section className={commun.section}>
          <form className={styles.formulaire} onSubmit={soumettre} noValidate>
            <div className={styles.champ}>
              <label htmlFor="type">Vous êtes</label>
              <select
                id="type"
                value={form.type}
                onChange={(e) =>
                  setForm({ ...form, type: e.target.value as ContactForm["type"] })
                }
              >
                <option value="">— Choisissez —</option>
                <option value="mecene">Un mécène ou donateur</option>
                <option value="etablissement">
                  Un établissement (ESAT, FAM, foyer, GEM…)
                </option>
                <option value="entreprise">Une entreprise partenaire</option>
                <option value="autre">Autre</option>
              </select>
              {erreurs.type && <p className={styles.erreur}>{erreurs.type}</p>}
            </div>

            <div className={styles.champ}>
              <label htmlFor="nom">Votre nom</label>
              <input
                id="nom"
                value={form.nom}
                placeholder="Sophie Martin"
                onChange={(e) => setForm({ ...form, nom: e.target.value })}
              />
              {erreurs.nom && <p className={styles.erreur}>{erreurs.nom}</p>}
            </div>

            <div className={styles.champ}>
              <label htmlFor="organisation">Votre structure (facultatif)</label>
              <input
                id="organisation"
                value={form.organisation}
                placeholder="Fondation Exemple, ESAT les Pins…"
                onChange={(e) => setForm({ ...form, organisation: e.target.value })}
              />
            </div>

            <div className={styles.champ}>
              <label htmlFor="email">Votre adresse e-mail</label>
              <input
                id="email"
                type="email"
                value={form.email}
                placeholder="sophie.martin@exemple.fr"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {erreurs.email && <p className={styles.erreur}>{erreurs.email}</p>}
            </div>

            <div className={styles.champ}>
              <label htmlFor="message">Votre message</label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                placeholder="Je souhaite en savoir plus sur un partenariat avec Phénix / contribuer à financer les activités / travailler avec vos éducateurs…"
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <p className={styles.indication}>
                Pas de donnée de santé ici : un éducateur vous appellera pour
                en parler.
              </p>
            </div>

            <button type="submit" className={commun.boutonPrimaire}>
              Envoyer mon message →
            </button>
          </form>
        </section>

        <section className={`${commun.section} ${commun.sectionClaire}`}>
          <span className={commun.label}>Ou par téléphone</span>
          <h2 className={commun.titre}>Contactez directement Phénix</h2>
          <p>
            📞 <strong>04 XX XX XX XX</strong>
            <br />
            Du lundi au vendredi, 9 h – 17 h
          </p>
          <p>
            📧 <strong>contact@phenix-sport-adapte.fr</strong>
          </p>
        </section>

        <SiteFooter />
      </div>
    </div>
  );
}
