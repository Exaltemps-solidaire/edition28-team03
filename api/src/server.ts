// Service api du gabarit : écoute sur PORT (8081 par défaut), journaux sur la sortie standard.
// Lancé directement par Node (suppression des types TypeScript), sans étape de compilation.
import { createServer, type IncomingMessage } from "node:http";
import { router } from "./routes.ts";
import { initialiser, store } from "./db.ts";

const port = Number(process.env.PORT ?? 8081);

async function lireCorpsJson(req: IncomingMessage): Promise<unknown> {
  const morceaux: Buffer[] = [];
  for await (const morceau of req) morceaux.push(morceau as Buffer);
  const texte = Buffer.concat(morceaux).toString("utf-8");
  if (!texte) return undefined;
  try {
    return JSON.parse(texte);
  } catch {
    return undefined;
  }
}

const serveur = createServer(async (req, res) => {
  const corpsRequete = req.method === "POST" ? await lireCorpsJson(req) : undefined;
  const { statut, corps } = await router(req.method ?? "GET", req.url ?? "/", corpsRequete, store);
  if (corps === undefined) {
    res.writeHead(statut).end();
  } else {
    res.writeHead(statut, { "Content-Type": "application/json" }).end(JSON.stringify(corps));
  }
});

await initialiser();
serveur.listen(port, () => console.log(`api : à l'écoute sur le port ${port}`));

// Arrêt propre : le conteneur reçoit SIGTERM, on termine les requêtes en cours avant de sortir.
for (const signal of ["SIGTERM", "SIGINT"] as const) {
  process.on(signal, () => {
    console.log(`api : ${signal} reçu, arrêt`);
    serveur.close(() => process.exit(0));
  });
}
