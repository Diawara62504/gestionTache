import React from 'react'
import { NavLink } from 'react-router-dom'




export default function NavBar() {
  return (
    <div className='bg-blue-400 p-3 flex justify-between items-center '>
        <NavLink to="/Accueil">
        <span className='ml-4 text-2xl text-gray-900'>📝Gestion de tâche</span>
        </NavLink>
        <div className="text-white gap-10 text-lg hidden md:flex hover:underline-offset-1">
        <NavLink to="/Task">Tâche</NavLink>
        <NavLink to="/Membre">Membre</NavLink>
       
        </div>
        <NavLink to="/Login" className="text-end mr-4 text-xl text-green-200">Connexion</NavLink>
    </div>
  )
}
