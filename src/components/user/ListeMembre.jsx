import React from 'react'

export default function ListeMembre({register}) {

    
  return (
    <div>
      <div className="">
        <h1 className="text-4xl text-center mt-4 shadow-lg">Listes des Membres</h1>
        {register? (
          <div className="flex flex-wrap">
            {register.map((item)=> (
              <div key={item.id} className={`bg-slate-700 p-4 rounded-xl m-2 text-white`}>
                  <p>Pseudo : {item.pseudo}</p>
                  <p>Email : {item.email}</p>
                  <p>Role: {item.role}</p>
              </div>
            ))}
          </div>
        ) : (
          <h1>Aucun utilisateur trouvé</h1>
        )}
      </div>
    </div>
  )
}
