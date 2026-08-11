function EtudiantList({ etudiants, onDelete, onEdit }) {
    return (
        <div className="etudiant-list">
            <h2>Liste des étudiants</h2>
            {etudiants.length === 0 ? (
                <p className="empty-state">Aucun étudiant pour le moment.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Email</th>
                            <th>Niveau</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {etudiants.map((etu) => (
                            <tr key={etu.id}>
                                <td>{etu.nom}</td>
                                <td>{etu.email}</td>
                                <td>{etu.niveau}</td>
                                <td className="actions-cell">
                                    <button className="btn btn-edit" onClick={() => onEdit(etu)}>
                                        Modifier
                                    </button>
                                    <button className="btn btn-delete" onClick={() => onDelete(etu.id)}>
                                        Supprimer
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default EtudiantList;