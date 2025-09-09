import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    setError(false); // Reset error on new submission

    if (!email || !password) {
      return alert("Veuillez remplir tous les champs !");
    }

    // Retrieve users from the correct localStorage key
    const registeredUsers = JSON.parse(localStorage.getItem("Inscrit")) || [];

    // Find the user that matches email and password
    const foundUser = registeredUsers.find(user => user.email === email && user.password === password);

    if (foundUser) {
      // On success, store the connected user and navigate
      localStorage.setItem("UserConnecté", JSON.stringify(foundUser));
      navigate("/Task"); // Redirect to the Task page
    } else {
      // On failure, show an error message
      setError(true);
    }
  };

  return (
    <div>
      <form className='bg-slate-800 w-[370px] mx-auto p-8 flex flex-col gap-4 rounded-2xl shadow-slate-800 mt-6' onSubmit={submit}>
        <p className='text-center text-2xl text-white'>CONNEXION</p>
        <hr/>
        <div className='flex flex-col'>
          <label className='text-xl text-white'>Email</label>
          <input className='p-2 rounded-lg' type="email" onChange={(e) => setEmail(e.target.value)} value={email} />
        </div>
        <div className='flex flex-col'>
          <label className='text-xl text-white'>Mot de Passe</label>
          <input className='p-2 rounded-lg' type="password" onChange={(e) => setPassword(e.target.value)} value={password} />
        </div>
        
        <button className='bg-green-500 w-[200px] p-2 rounded-xl mx-auto'>Se connecter</button>
        
        {error && <p className="text-red-500 text-center mt-2">Email ou mot de passe incorrect.</p>}
        
        <p className='text-white text-center mt-4'>Pas de compte ? <span className='text-blue-600 hover:text-red-200 transition-all cursor-pointer' onClick={() => navigate("/Register")}>Créer un compte</span></p>
      </form>
    </div>
  );
}