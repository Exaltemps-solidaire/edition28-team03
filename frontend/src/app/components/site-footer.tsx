import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.pied}>
      <strong className={styles.nom}>Phénix – Sport Adapté</strong>
      <p>Aix-en-Provence · Pays d&apos;Aix · Bouches-du-Rhône</p>
      <p>Affilié FFSA · Association loi 1901</p>
    </footer>
  );
}
