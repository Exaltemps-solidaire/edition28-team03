"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import commun from "../components/commun.module.css";

type Evenement = {
  id: number;
  titre: string;
  date: string;
  description: string;
};

const agendaExemple: Evenement[] = [
  {
    id: -1,
    titre: "🎨 Visite du musée Granet",
    date: "Samedi 10 janvier 2026 · Aix-en-Provence",
    description: "Encadrée par 2 éducateurs.",
  },
  {
    id: -2,
    titre: "🌲 Randonnée au Plateau du Cengle",
    date: "Samedi 24 janvier 2026 · Aix-en-Provence",
    description: "Niveau facile · Transport inclus.",
  },
  {
    id: -3,
    titre: "🎭 Spectacle de danse — Grand Théâtre",
    date: "Samedi 7 février 2026 · Aix-en-Provence",
    description: "Places limitées · Contactez-nous.",
  },
];

export default function Activites() {
  const [evenements, setEvenements] = useState<Evenement[] | null>(null);

  useEffect(() => {
    fetch("/api/v1/evenements")
      .then((reponse) => (reponse.ok ? reponse.json() : []))
      .then((liste: Evenement[]) => setEvenements(liste))
      .catch(() => setEvenements([]));
  }, []);

  const agenda = evenements && evenements.length > 0 ? evenements : agendaExemple;

  return (
    <div className={commun.page}>
      <SiteHeader />
      <div className={commun.contenu}>
        <Link href="/" className={commun.retour}>
          ← Retour à l&apos;accueil
        </Link>

        <div className={commun.pageHero}>
          <h1>Nos activités</h1>
          <p>
            Sport, culture et loisirs adaptés — pour chaque sportif, à son
            rythme, dans le Pays d&apos;Aix.
          </p>
        </div>

        <section className={commun.section}>
          <span className={commun.label}>4 dynamiques</span>
          <div className={commun.cartes}>
            <div className={commun.carte}>
              <div className={commun.carteIcone}>🏢</div>
              <h3>Ateliers en établissements</h3>
              <p>
                Cycles de 7 séances (2 h/semaine) en ESAT, FAM, foyers et GEM.
                Groupes de 2 à 8 personnes avec un éducateur spécialisé.
              </p>
            </div>
            <div className={commun.carte}>
              <div className={commun.carteIcone}>⚽</div>
              <h3>Club sportif adapté</h3>
              <p>
                Football, natation et autres sports en club. Les éducateurs
                accompagnent chaque sportif individuellement ou en groupe.
              </p>
            </div>
            <div className={commun.carte}>
              <div className={commun.carteIcone}>🗓️</div>
              <h3>Sorties loisirs</h3>
              <p>
                Un samedi sur deux dans tout le Pays d&apos;Aix. Culture,
                nature, loisirs — programme mis à jour régulièrement.
              </p>
            </div>
            <div className={commun.carte}>
              <div className={commun.carteIcone}>🏕️</div>
              <h3>Séjours (nouveau)</h3>
              <p>
                Des séjours de plusieurs jours pour aller plus loin. Un
                premier séjour réalisé, un projet de séjour vélo en cours.
              </p>
            </div>
          </div>
        </section>

        <section className={`${commun.section} ${commun.sectionClaire}`}>
          <span className={commun.label}>Agenda des sorties</span>
          <h2 className={commun.titre}>Prochaines sorties</h2>
          <div className={commun.cartes}>
            {agenda.map((evenement) => (
              <div key={evenement.id} className={commun.carte}>
                <h3>{evenement.titre}</h3>
                <p>{evenement.date}</p>
                <p>{evenement.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={commun.section}>
          <span className={commun.label}>Rejoindre Phénix</span>
          <h2 className={commun.titre}>Comment ça marche ?</h2>
          <p>
            Les inscriptions annuelles se font via votre établissement ou
            directement auprès de Phénix, chaque septembre. Pour une sortie,
            contactez-nous : un éducateur vérifie avec vous que l&apos;activité
            est adaptée, puis vous envoie le lien d&apos;inscription.
          </p>
          <Link href="/contact" className={commun.boutonPrimaire}>
            ✉️ Nous contacter pour s&apos;inscrire
          </Link>
        </section>

        <SiteFooter />
      </div>
    </div>
  );
}
