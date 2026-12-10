"use client";

import { useRouter } from "next/navigation";
import { personas } from "@/lib/persona";
import { usePersona } from "../persona-provider";
import styles from "./page.module.css";

export default function QuiEtesVous() {
  const { choisirPersona } = usePersona();
  const router = useRouter();

  function choisir(id: string, destination: string) {
    choisirPersona(id);
    router.push(destination);
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.titre}>Qui êtes-vous ?</h1>
      <p className={styles.sousTitre}>
        Choisissez la personne que vous incarnez pour cette démonstration.
        Un bouton en haut de l&apos;écran permet d&apos;en changer à tout moment.
      </p>
      <ul className={styles.liste}>
        {personas.map((persona) => (
          <li key={persona.id}>
            <button
              type="button"
              className={styles.carte}
              onClick={() => choisir(persona.id, persona.destination)}
            >
              <span className={styles.nom}>{persona.nom}</span>
              <span className={styles.role}>{persona.role}</span>
              <span className={styles.description}>{persona.description}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
