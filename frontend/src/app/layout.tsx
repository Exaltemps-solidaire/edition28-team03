import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Phénix — Déploie tes ailes !",
  description:
    "Phénix, association sportive et de loisirs adaptés dans le Pays d'Aix.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
