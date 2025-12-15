import React, { useEffect, useState } from 'react';

function PersonInfo() {
  const [personne, setPersonne] = useState({});
  const [userId, setUserId] = useState(1); // à remplacer par l'ID de la personne à afficher

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((response) => response.json())
      .then((data) => setPersonne(data));
  }, [userId]);
  
  const changeId = (e) => {
    // Appelez une fonction de sauvegarde du nom dans le composant parent
    setUserId(e.target.value);
  };

  return (
    <div>
      <p>Nom: {personne.name}</p>
      <p>Âge: {personne.age}</p>
      <p>Email: {personne.email}</p>
      <p>Ville: {personne.address ? personne.address.city : ''}</p>

      <input type="number" value={userId} onChange={changeId} />

    </div>
  );
}

export default PersonInfo;
