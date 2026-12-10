import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import commun from "../components/commun.module.css";

export default function Confirmation() {
  return (
    <div className={commun.page}>
      <SiteHeader />
      <div className={commun.contenu}>
        <div className={commun.confirmBox}>
          <div className={commun.check}>✅</div>
          <h2>Message envoyé !</h2>
          <p>
            Merci pour votre intérêt pour Phénix.
            <br />
            La trésorière vous répond sous <strong>48 h ouvrées</strong>.
          </p>
        </div>

        <section className={commun.section}>
          <span className={commun.label}>En attendant</span>
          <h2 className={commun.titre}>Découvrez Phénix en action</h2>
          <p>
            Phénix est une association dynamique et active, avec des sorties
            chaque quinzaine, des ateliers sportifs réguliers et une équipe
            passionnée.
          </p>
          <Link href="/activites" className={commun.boutonSecondaire}>
            Voir nos activités
          </Link>
          <Link href="/don" className={commun.boutonSecondaire}>
            ❤️ Faire un don
          </Link>
        </section>

        <section className={`${commun.section} ${commun.sectionClaire}`}>
          <span className={commun.label}>Phénix sur les réseaux</span>
          <p>
            📸 <strong>Instagram</strong> @phenix_sport_adapte
            <br />
            👍 <strong>Facebook</strong> /phenixsportadapte
          </p>
        </section>

        <section className={commun.section}>
          <Link href="/" className={commun.boutonPrimaire}>
            ← Retour à l&apos;accueil
          </Link>
        </section>

        <SiteFooter />
      </div>
    </div>
  );
}
