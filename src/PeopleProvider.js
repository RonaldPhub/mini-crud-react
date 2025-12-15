import React, { createContext, useContext, useState } from 'react';

// Créer un contexte pour stocker l'état global
const PeopleContext = createContext();

function PeopleProvider({ children }) {
  const [people, setPeople] = useState([
    { id: 1, name: 'Alice', age: 30 },
    { id: 2, name: 'Bob', age: 25 },
  ]);

  const addPerson = (person) => {
    setPeople([...people, person]);
  };

  return (
    <PeopleContext.Provider value={{ people, addPerson }}>
      {children}
    </PeopleContext.Provider>
  );
}

function PersonList() {
  const { people } = useContext(PeopleContext);

  return (
    <div>
      <h2>Liste de Personnes</h2>
      <ul>
        {people.map((person, index) => (
          <li key={index}>{person.name}</li>
        ))}
      </ul>
    </div>
  );
}

function AddPerson() {
  const { addPerson } = useContext(PeopleContext);
  const [name, setName] = useState('');

  const handleAddPerson = () => {
    addPerson({ name });
    setName('');//remet à zéro l'input
  };

  return (
    <div>
      <h2>Ajouter une Personne</h2>
      <input
        type="text"
        placeholder="Nom"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleAddPerson}>Ajouter</button>
    </div>
  );
}

export { PeopleProvider, PersonList, AddPerson };
