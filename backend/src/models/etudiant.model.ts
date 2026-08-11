import { pool } from "../config/db";

export async function getAllEtudiants() {
    const result = await pool.query("SELECT * FROM etudiants ORDER BY id");
    return result.rows;
}

export async function getEtudiantById(id: string) {
    const result = await pool.query("SELECT * FROM etudiants WHERE id = $1", [id]);
    return result.rows[0];
}

export async function createEtudiant(nom: string, email: string, niveau: string) {
    const result = await pool.query(
        "INSERT INTO etudiants (nom, email, niveau) VALUES ($1, $2, $3) RETURNING *",
        [nom, email, niveau]
    );
    return result.rows[0];
}

export async function updateEtudiant(id: string, nom: string, email: string, niveau: string) {
    const result = await pool.query(
        "UPDATE etudiants SET nom = $1, email = $2, niveau = $3 WHERE id = $4 RETURNING *",
        [nom, email, niveau, id]
    );
    return result.rows[0];
}

export async function patchEtudiant(id: string, fields: Partial<{ nom: string; email: string; niveau: string }>) {
    const keys = Object.keys(fields);
    if (keys.length === 0) return getEtudiantById(id);

    const setClause = keys.map((key, i) => `${key} = $${i + 1}`).join(", ");
    const values = Object.values(fields);

    const result = await pool.query(
        `UPDATE etudiants SET ${setClause} WHERE id = $${keys.length + 1} RETURNING *`,
        [...values, id]
    );
    return result.rows[0];
}

export async function deleteEtudiant(id: string) {
    const result = await pool.query("DELETE FROM etudiants WHERE id = $1 RETURNING *", [id]);
    return result.rows[0];
}