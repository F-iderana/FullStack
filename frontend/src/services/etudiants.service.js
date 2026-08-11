const API_URL = "http://localhost:30000/etudiants";

export async function getEtudiants() {
    const res = await fetch(API_URL);
    return res.json();
}

export async function createEtudiant(data) {
    const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    return res.json();
}

export async function updateEtudiant(id, data) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    return res.json();
}

export async function deleteEtudiant(id) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });
    return res.json();
}