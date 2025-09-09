import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [pseudo, setPseudo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("membre");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!pseudo || !email || !password || !role) {
      return alert("Veuillez remplir tous les champs !");
    }

    const newUser = {
      id: Date.now(),
      pseudo,
      email,
      password, // Note: Storing passwords in plaintext in localStorage is very insecure.
      role
    };

    // Get existing users, or initialize an empty array
    const storedUsers = JSON.parse(localStorage.getItem("Inscrit")) || [];
    
    // Add the new user
    const updatedUsers = [...storedUsers, newUser];
    
    // Save back to localStorage
    localStorage.setItem("Inscrit", JSON.stringify(updatedUsers));

    // Reset form and navigate
    setPseudo("");
    setEmail("");
    setPassword("");
    setRole("membre");
    
    alert("Inscription réussie ! Vous pouvez maintenant vous connecter.");
    navigate("/login");
  };

  return (
    <div>
      <form className='bg-slate-800 w-[370px] mx-auto p-8 flex flex-col gap-4 rounded-2xl shadow-slate-800 mt-6' onSubmit={submit}>
        <p className='text-center text-2xl text-white'>INSCRIPTION</p>
        <hr/>
        <div className='flex flex-col'>
          <label className='text-xl text-white'>Pseudo</label>
          <input className='p-2 rounded-lg' onChange={(e) => setPseudo(e.target.value)} value={pseudo} />
        </div>
        <div className='flex flex-col'>
          <label className='text-xl text-white'>Email</label>
          <input className='p-2 rounded-lg' onChange={(e) => setEmail(e.target.value)} value={email}></input>
        </div>
        <div className='flex flex-col'>
          <label className='text-xl text-white'>Mot de Passe</label>
          <input className='p-2 rounded-lg' type="password" onChange={(e) => setPassword(e.target.value)} value={password}></input>
        </div>
        <div className='flex flex-col'>
          <label className='text-xl text-white'>Role</label>
          <select className='p-2 rounded-lg' onChange={(e) => setRole(e.target.value)} value={role}>
            <option value="admin">Admin</option>
            <option value="membre">Membre</option>
          </select>
        </div>
        
        <button className='bg-green-500 w-[200px] p-2 rounded-xl mx-auto'>S'inscrire</button>
        <p className='text-white text-center'>Déjà un compte ? <span className='text-blue-600 hover:text-red-200 transition-all cursor-pointer' onClick={() => navigate("/Login")}>Se connecter</span></p>
      </form>
    </div>
  );
}