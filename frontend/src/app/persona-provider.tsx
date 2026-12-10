"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { trouverPersona, type Persona } from "@/lib/persona";
import styles from "./persona-provider.module.css";

const STOCKAGE_CLE = "phenix-persona";

type PersonaContextValeur = {
  persona: Persona | undefined;
  choisirPersona: (id: string) => void;
};

const PersonaContext = createContext<PersonaContextValeur | null>(null);

export function usePersona() {
  const contexte = useContext(PersonaContext);
  if (!contexte) {
    throw new Error("usePersona doit être utilisé sous PersonaProvider");
  }
  return contexte;
}

// Le site public (accueil, activités, mécène, don, contact) est navigable librement,
// sans rôle choisi : seul le back office (réservé à la trésorière) rappelle le rôle actif.
export function PersonaProvider({ children }: { children: ReactNode }) {
  const [personaId, setPersonaId] = useState<string | null>(() =>
    typeof window === "undefined"
      ? null
      : window.localStorage.getItem(STOCKAGE_CLE),
  );
  const pathname = usePathname();

  function choisirPersona(id: string) {
    window.localStorage.setItem(STOCKAGE_CLE, id);
    setPersonaId(id);
  }

  const persona = trouverPersona(personaId);
  const estBackOffice = pathname.startsWith("/back-office");

  return (
    <PersonaContext.Provider value={{ persona, choisirPersona }}>
      {persona && estBackOffice && (
        <div className={styles.bandeau}>
          <span>
            Vous incarnez <strong>{persona.nom}</strong> ({persona.role})
          </span>
          <Link href="/qui-etes-vous" className={styles.lien}>
            Changer de rôle
          </Link>
        </div>
      )}
      {children}
    </PersonaContext.Provider>
  );
}
