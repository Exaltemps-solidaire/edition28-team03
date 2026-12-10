"use client";

import { useState } from "react";
import styles from "./planning-semaine.module.css";

type Seance = { heure: string; sport: string; lieu: string; tag?: string };
type Jour = { nom: string; seances: Seance[] };

const PLANNING: Jour[] = [
  {
    nom: "Lundi",
    seances: [
      { heure: "10h30 – 12h", sport: "Natation (nage lente)", lieu: "Centre aquatique, Venelles" },
      { heure: "17h15 – 18h30", sport: "Football", lieu: "Stade de la Molière" },
    ],
  },
  {
    nom: "Mardi",
    seances: [
      { heure: "10h – 11h", sport: "Renforcement musculaire", lieu: "La Tour-d'Aigues" },
      { heure: "11h – 12h", sport: "Badminton", lieu: "La Tour-d'Aigues" },
      { heure: "18h30 – 20h", sport: "Athlétisme", lieu: "Stade Georges Carcassonne" },
    ],
  },
  {
    nom: "Mercredi",
    seances: [
      { heure: "17h – 18h", sport: "Tennis de table", lieu: "Aux Parons", tag: "Compétition" },
    ],
  },
  {
    nom: "Jeudi",
    seances: [
      { heure: "13h30 – 14h30", sport: "Activités motrices", lieu: "Parc Jean Giono, Septèmes-les-Vallons" },
      { heure: "16h – 17h", sport: "Activité physique adaptée", lieu: "Vitrolles" },
      { heure: "18h – 19h", sport: "Pétanque", lieu: "Boulodrome de Gardanne" },
      { heure: "18h30 – 20h", sport: "Triathlon inclusif", lieu: "Avec le club de triathlon de Vitrolles", tag: "Inclusif" },
    ],
  },
  {
    nom: "Vendredi",
    seances: [
      { heure: "13h30 – 14h30", sport: "Natation", lieu: "Centre aquatique, Venelles", tag: "Compétition" },
      { heure: "15h – 16h", sport: "Cardio-training", lieu: "Keepcool, Ventabren" },
      { heure: "17h – 18h", sport: "Motricité et danse", lieu: "Châteauneuf-le-Rouge" },
    ],
  },
];

function jourOuvreParDefaut(): number {
  const aujourdhui = new Date().getDay();
  return aujourdhui >= 1 && aujourdhui <= 5 ? aujourdhui - 1 : 0;
}

export function PlanningSemaine() {
  const [jourActif, setJourActif] = useState(jourOuvreParDefaut);
  const jour = PLANNING[jourActif];

  return (
    <div className={styles.planning}>
      <div className={styles.onglets} role="group" aria-label="Choisir un jour">
        {PLANNING.map((j, index) => (
          <button
            key={j.nom}
            type="button"
            className={styles.onglet}
            aria-pressed={index === jourActif}
            onClick={() => setJourActif(index)}
          >
            {j.nom}
          </button>
        ))}
      </div>
      <p className={styles.jourTitre} aria-live="polite">
        {jour.seances.length} séance{jour.seances.length > 1 ? "s" : ""} le{" "}
        {jour.nom.toLowerCase()}
      </p>
      <ul className={styles.seances}>
        {jour.seances.map((s) => (
          <li key={s.heure + s.sport} className={styles.seance}>
            <span className={styles.heure}>{s.heure}</span>
            <span className={styles.sport}>{s.sport}</span>
            <span className={styles.lieu}>📍 {s.lieu}</span>
            {s.tag && <span className={styles.tag}>{s.tag}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
