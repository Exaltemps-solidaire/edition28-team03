import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import commun from "../components/commun.module.css";

export default function Don() {
  return (
    <div className={commun.page}>
      <SiteHeader />
      <div className={commun.contenu}>
        <Link href="/" className={commun.retour}>
          ← Retour à l&apos;accueil
        </Link>

        <div className={commun.pageHero}>
          <h1>
            ❤️ Faire un don
            <br />à Phénix
          </h1>
          <p>
            Chaque don compte. Votre soutien permet à Phénix de rester actif
            et de toucher plus de sportifs.
          </p>
        </div>

        <section className={commun.section}>
          <span className={commun.label}>Montants suggérés</span>
          <h2 className={commun.titre}>Choisissez votre don</h2>
          <div className={commun.impactGrid}>
            <div className={commun.impactCellule}>
              <span className={commun.impactNum}>20 €</span>
              <span className={commun.impactLbl}>
                Une séance d&apos;activité pour 1 sportif
              </span>
            </div>
            <div className={commun.impactCellule}>
              <span className={commun.impactNum}>50 €</span>
              <span className={commun.impactLbl}>
                Cotisation soutien + reçu fiscal de 30 €
              </span>
            </div>
            <div className={commun.impactCellule}>
              <span className={commun.impactNum}>100 €</span>
              <span className={commun.impactLbl}>
                Une sortie loisirs pour 1 sportif
              </span>
            </div>
            <div className={commun.impactCellule}>
              <span className={commun.impactNum}>Libre</span>
              <span className={commun.impactLbl}>Votre montant, votre façon</span>
            </div>
          </div>
        </section>

        <section className={`${commun.section} ${commun.sectionClaire}`}>
          <span className={commun.label}>Avantage fiscal</span>
          <h2 className={commun.titre}>Un reçu fiscal vous est envoyé</h2>
          <p>
            Phénix est une association loi 1901 reconnue d&apos;intérêt
            général. Vos dons peuvent ouvrir droit à une réduction
            d&apos;impôt — à vérifier auprès d&apos;un conseiller fiscal ou
            sur impots.gouv.fr.
          </p>
        </section>

        <section className={commun.section}>
          <span className={commun.label}>Comment donner</span>
          <h2 className={commun.titre}>Par virement ou chèque</h2>
          <p>
            Contactez la trésorière pour obtenir les coordonnées bancaires de
            l&apos;association et recevoir votre reçu fiscal.
          </p>
          <Link href="/contact" className={commun.boutonPrimaire}>
            ✉️ Contacter la trésorière
          </Link>
        </section>

        <section className={commun.section}>
          <span className={commun.label}>Envie d&apos;aller plus loin ?</span>
          <Link href="/mecene" className={commun.boutonSecondaire}>
            Devenir partenaire ou mécène
          </Link>
        </section>

        <SiteFooter />
      </div>
    </div>
  );
}
