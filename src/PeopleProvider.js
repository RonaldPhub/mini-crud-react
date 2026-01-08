import React, { createContext, useContext, useState } from 'react';
import { Link } from 'react-router-dom';

// Créer un contexte pour stocker l'état global
const PeopleContext = createContext();

function PeopleProvider({ children }) {
  // const [people, setPeople] = useState([
  //   { id: 1, name: 'Alice', age: 30 },
  //   { id: 2, name: 'Bob', age: 25 },
  // ]);
  const [people, setPeople] = useState([
    { id: 1, name: 'Alice', age: 30, email: 'alice@hotmail.fr', country: 'France' },
    { id: 2, name: 'Bob', age: 25, email: 'bob@gmail.com', country: 'Canada' },
  ]);

  // const addPerson = (person) => {
  //   setPeople([...people, person]);
  // };

  const addPerson = (person) => {
    const personToAdd = { id: people.length + 1, age: 30, ...person };
    setPeople([...people, personToAdd]);
    //setPeople([...people, person]);
  };

  const updatePerson = (id, updatedFields) => {
    setPeople(prevPeople =>
      prevPeople.map(p =>
        p.id === id ? { ...p, ...updatedFields } : p
      )
    );
  };

  return (
    <PeopleContext.Provider value={{ people, addPerson, updatePerson }}>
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
          <li key={person.id}>
            <Link to={`/person/${person.id}`}>{person.name}</Link>
          </li>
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

export { PeopleProvider, PersonList, AddPerson, PeopleContext };
