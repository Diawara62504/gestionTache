export default function ListTask({ task, setTask, edit, currentUser }) { // 1. Accept currentUser

    const couleur = (priorite) => {
        switch (priorite) {
            case "haute": return "bg-red-400";
            case "moyenne": return "bg-red-200";
            case "faible": return "bg-green-100";
            default: return "bg-gray-100";
        }
    }

    return (
        <div className="">
            <h1 className="text-4xl text-center mt-4 shadow-lg">Listes des tâches</h1>
            {task && task.length > 0 ? (
                <div className="flex flex-wrap">
                    {task.map((item) => (
                        <div key={item.id} className={`bg-slate-700 p-4 rounded-xl m-2 ${couleur(item.priorite)}`}>
                            <p>Titre : {item.titre}</p>
                            <p>Description : {item.description}</p>
                            <p> Priorité : {item.priorite}</p>
                            <p> Status <button>{item.status}</button></p>
                            <p>Assigné à : {item.assigne}</p>
                            {/* 2. Fix "Créé par" display */}
                            <p>Créé par : {item.creer}</p> 
                            
                            {/* 3. Conditional rendering for admin buttons */}
                            {currentUser?.role === 'admin' && (
                                <div className="flex gap-4 text-white mt-4">
                                    <button className="bg-slate-900 p-2 rounded-lg" onClick={() => edit(item)}>Modifier✍️</button>
                                    <button className="bg-slate-900 p-2 rounded-lg" onClick={() => setTask(task.filter((e) => e.id !== item.id))}>Supprimer🗑️</button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <h1 className="text-center mt-4">Aucune tache trouvée</h1>
            )}
        </div>
    )
}