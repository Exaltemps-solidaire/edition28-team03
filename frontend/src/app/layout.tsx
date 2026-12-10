import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Bricolage_Grotesque } from "next/font/google";
import { PersonaProvider } from "./persona-provider";
import "./globals.css";

const policeTexte = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--police-texte",
});

const policeTitres = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "800"],
  variable: "--police-titres",
});

export const metadata: Metadata = {
  title: "Phénix — Déploie tes ailes !",
  description:
    "Phénix, association sportive et de loisirs adaptés dans le Pays d'Aix.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${policeTexte.variable} ${policeTitres.variable}`}>
      <body>
        <PersonaProvider>{children}</PersonaProvider>
      </body>
    </html>
  );
}
