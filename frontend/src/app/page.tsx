"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

type Evenement = {
  id: number;
  titre: string;
  date: string;
  description: string;
};

const chiffresCles = [
  { valeur: "250+", label: "Licenciés depuis la création" },
  { valeur: "30+", label: "Projets réalisés" },
  { valeur: "15+", label: "Établissements partenaires" },
  { valeur: "100%", label: "De sourires" },
];

export default function Home() {
  const [evenement, setEvenement] = useState<Evenement | null>(null);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    fetch("/api/v1/evenements")
      .then((reponse) => (reponse.ok ? reponse.json() : []))
      .then((evenements: Evenement[]) => {
        setEvenement(evenements[0] ?? null);
        setChargement(false);
      })
      .catch(() => setChargement(false));
  }, []);

  return (
    <div className={styles.page}>
      <header className={styles.entete}>
        <Image
          className={styles.logo}
          src="/logo.png"
          alt="Logo de l'association Phénix"
          width={96}
          height={82}
          priority
        />
        <p className={styles.slogan}>Phénix, déploie tes ailes !</p>
        <p className={styles.accroche}>
          Une association de sports et loisirs adaptés dans le Pays d&apos;Aix.
        </p>
      </header>
      <main className={styles.main}>
        <ul className={styles.chiffresCles}>
          {chiffresCles.map((chiffre) => (
            <li key={chiffre.label} className={styles.chiffre}>
              <p className={styles.chiffreValeur}>{chiffre.valeur}</p>
              <p className={styles.chiffreLabel}>{chiffre.label}</p>
            </li>
          ))}
        </ul>
        <h1 className={styles.titre}>Un événement à venir</h1>
        {evenement ? (
          <article className={styles.evenement}>
            <p className={styles.evenementTitre}>{evenement.titre}</p>
            <p className={styles.evenementDate}>{evenement.date}</p>
            <p className={styles.evenementDescription}>
              {evenement.description}
            </p>
          </article>
        ) : (
          !chargement && (
            <p className={styles.note}>Aucun événement à venir pour le moment.</p>
          )
        )}
        <div className={styles.nousSoutenir}>
          <Link href="/nous-soutenir" className={styles.boutonActive}>
            Nous soutenir
          </Link>
        </div>
      </main>
    </div>
  );
}
