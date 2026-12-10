import Link from "next/link";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import { PlanningSemaine } from "./components/planning-semaine";
import commun from "./components/commun.module.css";
import styles from "./page.module.css";

export default function Accueil() {
  return (
    <div className={commun.page}>
      <SiteHeader />
      <div className={styles.defilement}>
        <section className={styles.hero}>
          <span className={styles.heroEtiquette}>Sport adapté · Pays d&apos;Aix</span>
          <h1 className={styles.heroTitre}>
            Déploie tes ailes.
          </h1>
          <p className={styles.heroTexte}>
            Phénix accompagne les personnes en situation de handicap mental ou
            atteintes de troubles psychiques grâce au sport et aux loisirs.
          </p>
          <Link href="/don" className={commun.boutonPrimaire}>
            ❤️ Faire un don
          </Link>
          <Link href="/mecene" className={commun.boutonSecondaire}>
            Devenir partenaire
          </Link>
        </section>

        <section className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>7</span>
            <span className={styles.statLbl}>années d&apos;existence</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>2×</span>
            <span className={styles.statLbl}>plus de bénéficiaires en 2024</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>4</span>
            <span className={styles.statLbl}>activités proposées</span>
          </div>
        </section>

        <section className={commun.section}>
          <span className={commun.label}>Notre mission</span>
          <h2 className={commun.titre}>Phénix, déploie tes ailes !</h2>
          <p>
            Affiliée à la Fédération Française du Sport Adapté, Phénix propose
            des activités sportives, culturelles et de loisirs adaptées à
            Aix-en-Provence et ses environs.
          </p>
          <div className={commun.cartes}>
            <Link href="/activites" className={commun.carte}>
              <div className={commun.carteIcone}>⚽</div>
              <h3>Ateliers &amp; club sportif</h3>
              <p>Football, natation, activités en groupe — cycles de 7 séances.</p>
              <div className={commun.carteFleche}>Voir les activités →</div>
            </Link>
            <Link href="/activites" className={commun.carte}>
              <div className={commun.carteIcone}>🗓️</div>
              <h3>Sorties loisirs</h3>
              <p>Un samedi sur deux, dans tout le Pays d&apos;Aix. Programme à jour.</p>
              <div className={commun.carteFleche}>Voir le planning →</div>
            </Link>
            <Link href="/contact" className={commun.carte}>
              <div className={commun.carteIcone}>🏢</div>
              <h3>En établissement médico-social</h3>
              <p>Des cycles d&apos;activité physique adaptée animés chez vous, en ESAT, FAM, foyer ou GEM.</p>
              <div className={commun.carteFleche}>Construire un projet →</div>
            </Link>
          </div>
        </section>

        <section className={commun.section}>
          <span className={commun.label}>Saison 2025/2026</span>
          <h2 className={commun.titre}>Le planning de la semaine</h2>
          <PlanningSemaine />
        </section>

        <section className={`${commun.section} ${commun.sectionClaire}`}>
          <span className={commun.label}>Ce qu&apos;on entend</span>
          <h2 className={commun.titre}>L&apos;association qui fait la différence</h2>
          <blockquote className={commun.temoignage}>
            « Mon fils a retrouvé le sourire depuis qu&apos;il participe aux
            sorties. L&apos;équipe connaît chaque sportif par son prénom et
            adapte vraiment l&apos;activité. »
            <cite>— Marie, maman d&apos;un sportif Phénix (témoignage fictif)</cite>
          </blockquote>
        </section>

        <section className={commun.section}>
          <span className={commun.label}>Vous êtes mécène ou établissement ?</span>
          <h2 className={commun.titre}>Rejoignez les partenaires de Phénix</h2>
          <p>
            Votre soutien permet à Phénix de rester actif, dynamique, et de
            toucher encore plus de sportifs dans le Pays d&apos;Aix.
          </p>
          <div className={styles.espaceBouton}>
            <Link href="/mecene" className={commun.boutonPrimaire}>
              Voir le parcours partenaire
            </Link>
          </div>
        </section>

        <SiteFooter />
      </div>
    </div>
  );
}
