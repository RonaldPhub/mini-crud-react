import React, { useState } from 'react';
// import Person from './Person';
import PersonDetails from './PersonDetails';
// import PersonInfo from './PersonInfo';
// import { PeopleProvider, PersonList, AddPerson } from './PeopleProvider';
import


  function App() {
    // const [people, setPeople] = useState([
    //   { id: 1, name: 'Alice', age: 30 },
    //   { id: 2, name: 'Bob', age: 25 },
    // ]);

    // const handleDelete = (id) => {
    //   // Filtrer les composants à conserver (non supprimés)
    //   const updatedPeople = people.filter((person) => person.id !== id);
    //   setPeople(updatedPeople);
    // };

    // const handleSaveName = (id, newName) => {
    //   const updatedPeople = people.map((person) => {
    //     if (person.id === id) {
    //       return { ...person, name: newName };
    //     }
    //     return person;
    //   });
    //   setPeople(updatedPeople);
    // };

    const people = [
      { id: 1, name: 'Alice', age: 30 },
      { id: 2, name: 'Bob', age: 25 },
      { id: 3, name: 'Charlie', age: 35 },
    ];

    return (
      <div>
        {/* // <div>
      <h1>Liste des Personnes</h1>
      {people.map((person) => (
        <Person
          key={person.id}
          id={person.id}
          name={person.name}
          age={person.age}
          handleDelete={handleDelete}
          handleSaveName={handleSaveName}
        />
      ))}
    </div> */}


        {/* Tp4 exo1 */}
        <PersonDetails>
        </PersonDetails>

        {/* Tp4 exo2 */}
        {/* <PersonInfo> */}
        {/* </PersonInfo> */}

        {/* Tp4 exo3 */}
        {/* <PeopleProvider>
        <PersonList />
        <AddPerson />
      </PeopleProvider> */}
      </div>
    );
  }

export default App;
