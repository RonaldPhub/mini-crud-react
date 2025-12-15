import React, { useState } from 'react';

function Person(props) {
	const [age, setAge] = useState(props.age);
	
	const [name, setName] = useState(props.name);

  const handleBirthday = () => {
    setAge(age + 1);
  };
  
  const handleDelete = () => {
	// Insérez ici le code pour supprimer ce composant
	props.handleDelete(props.id);
  };
  
  const handleNameChange = (event) => {
    setName(event.target.value);
  };
  
  const handleSaveName = () => {
    // Appelez une fonction de sauvegarde du nom dans le composant parent
    props.handleSaveName(props.id, name);
  };
  
  return (
  <div>
    {props.name}
	<p>Je suis <input type="text" value={name} onChange={handleNameChange} /> et j'ai {age} ans.</p>
	<button onClick={handleBirthday}>Augmenter age</button>
	<button onClick={handleDelete}>Supprimer</button>
	<button onClick={handleSaveName}>Sauvegarder le nom</button>
  </div>
  );
}

export default Person;

