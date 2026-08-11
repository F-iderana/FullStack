import { useState, useEffect } from "react";
import EtudiantList from "./components/EtudiantList";
import EtudiantForm from "./components/EtudiantForm";
import {
    getEtudiants,
    createEtudiant,
    updateEtudiant,
    deleteEtudiant,
} from "./services/etudiants.service";

function App() {
    const [etudiants, setEtudiants] = useState([]);
    const [editingEtudiant, setEditingEtudiant] = useState(null);

    const loadEtudiants = async () => {
        const data = await getEtudiants();
        setEtudiants(data);
    };

    useEffect(() => {
        loadEtudiants();
    }, []);

    const handleSubmit = async (data) => {
        if (editingEtudiant) {
            await updateEtudiant(editingEtudiant.id, data);
            setEditingEtudiant(null);
        } else {
            await createEtudiant(data);
        }
        loadEtudiants();
    };

    const handleDelete = async (id) => {
        await deleteEtudiant(id);
        loadEtudiants();
    };

    const handleEdit = (etudiant) => {
        setEditingEtudiant(etudiant);
    };

    return (
        <div className="app-container">
            <h1 className="app-title">Gestion des étudiants</h1>
            <EtudiantForm onSubmit={handleSubmit} editingEtudiant={editingEtudiant} />
            <EtudiantList etudiants={etudiants} onDelete={handleDelete} onEdit={handleEdit} />
        </div>
    );
}

export default App;