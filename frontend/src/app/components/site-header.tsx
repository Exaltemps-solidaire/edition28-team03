"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./site-header.module.css";

const liens = [
  { href: "/", label: "🏠 Accueil" },
  { href: "/activites", label: "⚽ Nos activités" },
  { href: "/mecene", label: "🤝 Partenaires & mécènes" },
  { href: "/don", label: "❤️ Faire un don" },
  { href: "/contact", label: "✉️ Nous contacter" },
];

export function SiteHeader() {
  const [ouvert, setOuvert] = useState(false);

  return (
    <>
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
        <button
          type="button"
          className={styles.bascule}
          aria-label={ouvert ? "Fermer le menu" : "Menu"}
          aria-expanded={ouvert}
          onClick={() => setOuvert((valeur) => !valeur)}
        >
          <span className={ouvert ? styles.barreCroix1 : styles.barre} />
          <span className={ouvert ? styles.barreCroixMasquee : styles.barre} />
          <span className={ouvert ? styles.barreCroix2 : styles.barre} />
        </button>
      </header>

      {ouvert && (
        <nav className={styles.menu} aria-label="Menu principal">
          <ul className={styles.liste}>
            {liens.map((lien) => (
              <li key={lien.href}>
                <Link href={lien.href} onClick={() => setOuvert(false)}>
                  {lien.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.menuCta}>
            <Link href="/don" className={styles.boutonPrimaire} onClick={() => setOuvert(false)}>
              ❤️ Faire un don
            </Link>
          </div>
        </nav>
      )}
    </>
  );
}
