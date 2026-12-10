import Image from "next/image";
import styles from "./page.module.css";

const evenement = {
  titre: "Sortie natation adaptée",
  date: "18 janvier 2027",
  description:
    "Une après-midi piscine ouverte aux sportifs de Phénix, encadrée par nos éducateurs spécialisés.",
};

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
      </header>
      <main className={styles.main}>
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
