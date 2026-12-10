import Image from "next/image";
import styles from "./page.module.css";

const evenement = {
  titre: "Entraînement de football adapté",
  date: "Tous les lundis",
  description:
    "Un entraînement hebdomadaire ouvert aux sportifs de Phénix, encadré par nos éducateurs spécialisés.",
};

const chiffresCles = [
  { valeur: "250+", label: "Licenciés depuis la création" },
  { valeur: "30+", label: "Projets réalisés" },
  { valeur: "15+", label: "Établissements partenaires" },
  { valeur: "100%", label: "De sourires" },
];

export default function Home() {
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
        <article className={styles.evenement}>
          <p className={styles.evenementTitre}>{evenement.titre}</p>
          <p className={styles.evenementDate}>{evenement.date}</p>
          <p className={styles.evenementDescription}>
            {evenement.description}
          </p>
        </article>
        <div className={styles.nousSoutenir}>
          <button type="button" className={styles.boutonDesactive} disabled>
            Nous soutenir
          </button>
          <p className={styles.note}>Disponible à la prochaine étape.</p>
        </div>
      </main>
    </div>
  );
}
