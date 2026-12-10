"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

type Evenement = {
  id: number;
  titre: string;
  date: string;
  description: string;
};

export default function TableauDeBord() {
  const [evenements, setEvenements] = useState<Evenement[]>([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    fetch("/api/v1/evenements")
      .then((reponse) => (reponse.ok ? reponse.json() : []))
      .then((liste: Evenement[]) => {
        setEvenements(liste);
        setChargement(false);
      })
      .catch(() => setChargement(false));
  }, []);

  return (
    <div className={styles.page}>
      <h1 className={styles.titre}>Tableau de bord</h1>
      <p className={styles.sousTitre}>
        Les contenus du site, à jour ou à publier.
      </p>

      <Link href="/back-office/nouveau" className={styles.bouton}>
        Ajouter un événement
      </Link>

      <section className={styles.section}>
        <h2 className={styles.sectionTitre}>Événements</h2>
        {chargement && <p className={styles.note}>Chargement…</p>}
        {!chargement && evenements.length === 0 && (
          <p className={styles.note}>Aucun événement publié pour le moment.</p>
        )}
        <ul className={styles.liste}>
          {evenements.map((evenement, index) => (
            <li key={evenement.id} className={styles.carte}>
              <span className={styles.statut}>
                {index === 0 ? "Affiché sur l'accueil" : "Publié"}
              </span>
              <span className={styles.evenementTitre}>{evenement.titre}</span>
              <span className={styles.evenementDate}>{evenement.date}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
