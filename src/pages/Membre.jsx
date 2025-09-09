import React, { useState, useEffect } from 'react';
import ListeMembre from '../components/user/ListeMembre';

export default function Membre() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Retrieve the stored users from localStorage
    const storedUsers = JSON.parse(localStorage.getItem("Inscrit"));
    if (storedUsers) {
      setUsers(storedUsers);
    }
  }, []); // The empty dependency array ensures this runs only once on mount

  return (
    <div>
      {/* The 'register' prop is what ListeMembre expects */}
      <ListeMembre register={users} setRegister={setUsers} />
    </div>
  );
}