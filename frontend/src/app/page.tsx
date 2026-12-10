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
          <div className={styles.heroTexteBloc}>
            <span className={styles.heroEtiquette}>Sports et loisirs adaptés · Pays d&apos;Aix</span>
            <h1 className={styles.heroTitre}>
              Déploie <br />
              tes <span>ailes</span>.
            </h1>
            <p className={styles.heroTexte}>
              Du sport et des sorties pour les personnes en situation de handicap
              mental ou psychique. Chacun à son rythme, tous ensemble.
            </p>
            <div className={styles.heroCtas}>
              <Link href="#planning" className={styles.boutonEncre}>
                Voir le planning de la semaine
              </Link>
              <Link href="/contact" className={styles.boutonContour}>
                Nous contacter
              </Link>
            </div>
            <dl className={styles.stats}>
              <div>
                <dt>7</dt>
                <dd>années d&apos;existence</dd>
              </div>
              <div>
                <dt>2×</dt>
                <dd>plus de bénéficiaires en 2024</dd>
              </div>
              <div>
                <dt>4</dt>
                <dd>activités proposées</dd>
              </div>
            </dl>
          </div>
          <div className={styles.collage}>
            <div
              className={styles.photo1}
              role="img"
              aria-label="Photo : sportif en action (visuel fictif, aucune photo réelle de bénéficiaire)"
            >
              Photo : sportif en action
            </div>
            <div
              className={styles.photo2}
              role="img"
              aria-label="Photo : sortie (visuel fictif)"
            >
              Photo : sortie
            </div>
            <div
              className={styles.photo3}
              role="img"
              aria-label="Photo : groupe (visuel fictif)"
            >
              Photo : groupe
            </div>
            <div className={styles.badge} aria-hidden="true">
              Tous
              <br />
              en
              <br />
              mouvement
            </div>
          </div>
        </section>

        <div className={styles.ticker} aria-hidden="true">
          <span>
            Natation ✦ Football ✦ Athlétisme ✦ Badminton ✦ Tennis de table ✦
            Pétanque ✦ Triathlon inclusif ✦ Danse ✦ Cardio ✦ Natation ✦
            Football ✦ Athlétisme ✦ Badminton ✦ Tennis de table ✦ Pétanque ✦
            Triathlon inclusif ✦ Danse ✦ Cardio ✦{" "}
          </span>
        </div>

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
