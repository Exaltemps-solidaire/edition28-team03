"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./site-header.module.css";

const liens = [
  { href: "/", label: "Accueil" },
  { href: "/activites", label: "Nos activités" },
  { href: "/mecene", label: "Partenaires & mécènes" },
  { href: "/contact", label: "Nous contacter" },
];

const TAILLES = ["", "texteGrand", "texteTresGrand"] as const;
const STOCKAGE_TAILLE = "phenix-taille-texte";

export function SiteHeader() {
  const [ouvert, setOuvert] = useState(false);
  const [niveauTaille, setNiveauTaille] = useState(0);

  function appliquerTaille(niveau: number) {
    const racine = document.documentElement;
    TAILLES.forEach((classe) => classe && racine.classList.remove(classe));
    const classe = TAILLES[niveau];
    if (classe) racine.classList.add(classe);
    window.localStorage.setItem(STOCKAGE_TAILLE, String(niveau));
    setNiveauTaille(niveau);
  }

  return (
    <>
      <div className={styles.barreAccessibilite}>
        <span>Taille du texte</span>
        <button
          type="button"
          aria-label="Réduire la taille du texte"
          onClick={() => appliquerTaille(Math.max(0, niveauTaille - 1))}
        >
          A−
        </button>
        <button
          type="button"
          className={styles.boutonPlus}
          aria-label="Agrandir la taille du texte"
          onClick={() => appliquerTaille(Math.min(2, niveauTaille + 1))}
        >
          A+
        </button>
      </div>

      <header className={styles.entete}>
        <Link href="/" className={styles.logoLien} onClick={() => setOuvert(false)}>
          <Image
            src="/logo.png"
            alt="Logo de l'association Phénix"
            width={40}
            height={34}
            priority
          />
        </Link>

        <nav className={`${styles.nav} ${ouvert ? styles.navOuvert : ""}`} aria-label="Menu principal">
          <ul>
            {liens.map((lien) => (
              <li key={lien.href}>
                <Link href={lien.href} onClick={() => setOuvert(false)}>
                  {lien.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link href="/don" className={styles.boutonSoutenir}>
            ❤️ Nous soutenir
          </Link>
          <button
            type="button"
            className={styles.bascule}
            aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={ouvert}
            onClick={() => setOuvert((valeur) => !valeur)}
          >
            <span className={ouvert ? styles.barreCroix1 : styles.barre} />
            <span className={ouvert ? styles.barreCroixMasquee : styles.barre} />
            <span className={ouvert ? styles.barreCroix2 : styles.barre} />
          </button>
        </div>
      </header>
    </>
  );
}
