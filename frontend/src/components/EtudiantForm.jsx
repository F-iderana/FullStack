import { useState, useEffect } from "react";

function EtudiantForm({ onSubmit, editingEtudiant }) {
    const [nom, setNom] = useState("");
    const [email, setEmail] = useState("");
    const [niveau, setNiveau] = useState("");

    useEffect(() => {
        if (editingEtudiant) {
            setNom(editingEtudiant.nom || "");
            setEmail(editingEtudiant.email || "");
            setNiveau(editingEtudiant.niveau || "");
        } else {
            setNom("");
            setEmail("");
            setNiveau("");
        }
    }, [editingEtudiant]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ nom, email, niveau });
        setNom("");
        setEmail("");
        setNiveau("");
    };

    return (
        <form className="etudiant-form" onSubmit={handleSubmit}>
            <h2>{editingEtudiant ? "Modifier un étudiant" : "Ajouter un étudiant"}</h2>
            <div className="form-row">
                <input
                    type="text"
                    placeholder="Nom"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Niveau"
                    value={niveau}
                    onChange={(e) => setNiveau(e.target.value)}
                />
            </div>
            <button type="submit" className="btn btn-primary">
                {editingEtudiant ? "Enregistrer" : "Ajouter"}
            </button>
        </form>
    );
}

export default EtudiantForm;