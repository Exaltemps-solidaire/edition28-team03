import pg from "pg";
import type { EvenementsStore } from "./routes.ts";

const pool = new pg.Pool({
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 5432),
  database: process.env.DB_NAME ?? "team03",
  user: process.env.DB_USER ?? "postgres",
  password: process.env.DB_PASSWORD,
});

export async function initialiser(): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS evenements (
      id SERIAL PRIMARY KEY,
      titre TEXT NOT NULL,
      date TEXT NOT NULL,
      description TEXT NOT NULL,
      cree_le TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);
}

export const store: EvenementsStore = {
  async lister() {
    const { rows } = await pool.query(
      "SELECT id, titre, date, description FROM evenements ORDER BY cree_le DESC",
    );
    return rows;
  },
  async creer(evenement) {
    const { rows } = await pool.query(
      "INSERT INTO evenements (titre, date, description) VALUES ($1, $2, $3) RETURNING id, titre, date, description",
      [evenement.titre, evenement.date, evenement.description],
    );
    return rows[0];
  },
};
