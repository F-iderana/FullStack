import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

export async function initDb() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS etudiants (
            id SERIAL PRIMARY KEY,
            nom TEXT NOT NULL,
            email TEXT,
            niveau TEXT
        )
    `);
    console.log("Table 'etudiants' prête.");
}