import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ListTask from './ListTask';

export default function RegisterTask() {
    const [task, setTask] = useState([]);
    const [titre, setTitre] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("");
    const [priorite, setPrioite] = useState("");
    const [assigne, setAssigne] = useState("");
    
    const [remplace, setRemplace] = useState(true);
    const [id, setId] = useState(null);

    const [currentUser, setCurrentUser] = useState(null);
    const [members, setMembers] = useState([]);
    const navigate = useNavigate();

    // 1. Check for logged-in user and fetch members
    useEffect(() => {
        const connectedUser = JSON.parse(localStorage.getItem("UserConnecté"));
        if (!connectedUser) {
            alert("Vous devez être connecté pour accéder à cette page.");
            navigate("/login");
        } else {
            setCurrentUser(connectedUser);
        }

        const registeredMembers = JSON.parse(localStorage.getItem("Inscrit")) || [];
        setMembers(registeredMembers);
    }, [navigate]);

    // Load and save tasks from/to localStorage
    useEffect(() => {
       const tache = JSON.parse(localStorage.getItem("Taches"));
       if(tache){
        setTask(tache);
       }
    }, []);

    useEffect(() => {
       localStorage.setItem("Taches", JSON.stringify(task));
    }, [task]);
    
    const submit = (e) => {
        e.preventDefault();
        if (!titre || !description || !status || !priorite || !assigne) {
            return alert("Veuillez remplir tous les champs !");
        }
        
        if (id === null) {
            const newTask = {
                id: Date.now(),
                titre, 
                description,
                priorite,
                status,
                assigne,
                creer: currentUser?.pseudo // 2. Set creator automatically
            };
            setTask([...task, newTask]);
        } else {
            setTask(task.map((item) => item.id === id ? {...item, titre, description, priorite, status, assigne, creer: item.creer } : item));
            setId(null);
        }

        setTitre("");
        setDescription("");
        setRemplace(true);
        setStatus("");
        setPrioite("");
        setAssigne("");
    };
    
    const edit = (taches) => {
        setId(taches.id);
        setRemplace(false);
        setTitre(taches.titre);
        setDescription(taches.description);
        setPrioite(taches.priorite);
        setAssigne(taches.assigne);
    };

    // If no user, render nothing to prevent form flash
    if (!currentUser) {
        return null;
    }

    return (
        <div className=''>
          <form onSubmit={submit} className='bg-slate-500 w-[400px] mx-auto p-8 flex flex-col gap-4 rounded-2xl shadow-slate-800 mt-6'>
            <div className='flex gap-5 items-center justify-between'>
              <label className='text-2xl'>Titre</label>
              <input className='border-2 ml-4 border-black w-[195px] p-1' onChange={(e) => {setTitre(e.target.value)}} value={titre}></input>
            </div>
            <div className='flex gap-5 items-center justify-between'>
              <label className='text-2xl'>Description</label>
              <input className='border-2 border-black mt-3 w-[195px] p-1' onChange={(e) => {setDescription(e.target.value)}} value={description}></input>
            </div>
            <div className='flex gap-5 items-center justify-between'>
              <label className='text-2xl'>Priorité</label>
              <select onChange={(e) => {setPrioite(e.target.value)}} value={priorite} className='w-[195px] p-1'>
                <option value="">Priorité</option>
                <option value="faible">Faible👎</option>
                <option value="moyenne">Moyenne🤌</option>
                <option value="haute">Haute💪</option>
              </select>
            </div>
            <div className='flex gap-5 items-center justify-between'>
                <label className='text-2xl'>Status</label>
              <select onChange={(e) => {setStatus(e.target.value)}} value={status} className='w-[195px] p-1'>
                <option value="">Status</option>
                <option value="a faire">A faire🙆‍♂️</option>
                <option value="en cours">En cours⏳</option>
                <option value="fais">Fait✅</option>
              </select>
            </div>
            {/* 3. Populate "Assigné à" dropdown */}
            <div className='flex gap-5 items-center justify-between'>
                <label className='text-2xl'>Assigné à</label>
              <select onChange={(e) => {setAssigne(e.target.value)}} value={assigne} className='w-[195px] p-1'>
                <option value="">Assigner à un membre</option>
                {members.map((membre) => <option key={membre.id} value={membre.pseudo}>{membre.pseudo}</option>)}
              </select>
            </div>
            <p className="text-white">Créé par : {currentUser.pseudo}</p>
            <button className={`p-2 rounded-lg ${remplace ? "bg-green-300" : "bg-red-300"}`}>{remplace ? "Enregistrer💾" : "Modifier✍️"}</button>
          </form>
    
          <ListTask task={task} setTask={setTask} edit={edit} currentUser={currentUser} />
        </div>
      )
}