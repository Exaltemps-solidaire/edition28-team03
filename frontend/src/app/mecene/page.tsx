import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import commun from "../components/commun.module.css";

export default function Mecene() {
  return (
    <div className={commun.page}>
      <SiteHeader />
      <div className={commun.contenu}>
        <Link href="/" className={commun.retour}>
          ← Retour à l&apos;accueil
        </Link>

        <div className={commun.pageHero}>
          <h1>
            Soutenez Phénix,
            <br />
            déployez vos ailes
          </h1>
          <p>
            Votre partenariat finance directement des activités sportives pour
            des personnes en situation de handicap dans le Pays d&apos;Aix.
          </p>
        </div>

        <section className={commun.section}>
          <span className={commun.label}>Votre impact concret</span>
          <h2 className={commun.titre}>À quoi sert votre soutien ?</h2>
          <div className={commun.impactGrid}>
            <div className={commun.impactCellule}>
              <span className={commun.impactNum}>50 €</span>
              <span className={commun.impactLbl}>
                finance 1 mois de cotisation + reçu fiscal de 30 €
              </span>
            </div>
            <div className={commun.impactCellule}>
              <span className={commun.impactNum}>200 €</span>
              <span className={commun.impactLbl}>
                finance un cycle de 7 séances pour 1 sportif
              </span>
            </div>
            <div className={commun.impactCellule}>
              <span className={commun.impactNum}>500 €</span>
              <span className={commun.impactLbl}>
                finance une sortie loisirs pour le groupe
              </span>
            </div>
            <div className={commun.impactCellule}>
              <span className={commun.impactNum}>1 000 €</span>
              <span className={commun.impactLbl}>
                participe à financer un séjour sportif
              </span>
            </div>
          </div>
        </section>

        <section className={commun.section}>
          <span className={commun.label}>Comment nous soutenir</span>
          <h2 className={commun.titre}>Trois façons de s&apos;engager</h2>
          <div className={commun.cartes}>
            <div className={commun.carte}>
              <div className={commun.carteIcone}>💶</div>
              <h3>Don financier</h3>
              <p>
                Déductible à 66 % de l&apos;impôt sur le revenu (à vérifier
                auprès d&apos;un conseiller fiscal). Reçu fiscal envoyé sous
                15 jours.
              </p>
            </div>
            <div className={commun.carte}>
              <div className={commun.carteIcone}>🛠️</div>
              <h3>Mécénat de compétences</h3>
              <p>
                Mettez votre expertise au service de Phénix : site web,
                communication, juridique, comptabilité…
              </p>
            </div>
            <div className={commun.carte}>
              <div className={commun.carteIcone}>🏢</div>
              <h3>Contrat subventionné</h3>
              <p>
                Votre entreprise finance une partie d&apos;une intervention en
                établissement. L&apos;association propose un tarif accessible
                à l&apos;établissement, vous bénéficiez de la visibilité
                Phénix.
              </p>
            </div>
          </div>
        </section>

        <section className={`${commun.section} ${commun.sectionClaire}`}>
          <span className={commun.label}>Ils nous font confiance</span>
          <blockquote className={commun.temoignage}>
            « Phénix est une association sérieuse et structurée. Leur rapport
            d&apos;activité est clair, leur équipe réactive. Nous renouvelons
            notre partenariat chaque année. »
            <cite>
              — Responsable RSE d&apos;une PME aixoise (témoignage fictif)
            </cite>
          </blockquote>
        </section>

        <section className={commun.section}>
          <Link href="/contact" className={commun.boutonPrimaire}>
            ✉️ Prendre contact avec Phénix
          </Link>
          <Link href="/don" className={commun.boutonSecondaire}>
            ❤️ Faire un don dès maintenant
          </Link>
        </section>

        <SiteFooter />
      </div>
    </div>
  );
}
