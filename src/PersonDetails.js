import React, {useContext, useState } from 'react';
import { PeopleContext } from './PeopleProvider';
import { Link, useParams } from 'react-router-dom';

function PersonDetails() {
    // const [person, setPerson] = useState({
    //     name: 'Cristano Ronaldo',
    //     age: 38,
    //     email: 'cronaldo@vaiportugues.pt',
    //     country: 'Portual',
    // });

    // const [person, setPerson] = useState({person}); 


    // const handleSavePerson (){} 
    const handleValidateField = (field) => {
        setPerson(prev => ({
            ...prev,
            [field]: personTemp[field]
        }));

        updatePerson(person.id, {
            [field]: personTemp[field]
        });
    };

    // const handleInputChange = (e) => {
    //     const { name, value } = e.target;
    //     setPerson({ ...person, [name]: value });
    // };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setPersonTemp({ ...person, [name]: value });
    };

    const { id } = useParams();

    const { people, updatePerson } = useContext(PeopleContext);
    //const people  = useContext(PeopleContext.people);

    const personRecup = people.find(p => p.id === parseInt(id));
    const [person, setPerson] = useState(personRecup);
    const [personTemp, setPersonTemp] = useState(personRecup);

    if (!person) {
        return (
            <div>
                <p>Personne introuvable</p>
                <Link to="/">⬅ Retour à la liste</Link>
            </div>
        );
    }

    return (
        // <div>
        //     {person.name}<input type="text" name="name" value={person.name} onChange={handleInputChange} />
        //     {person.age}<input type="number" name="age" value={person.age} onChange={handleInputChange} />
        //     {person.email}<input type="text" name="email" value={person.email} onChange={handleInputChange} />
        //     {person.country}<input type="text" name="country" value={person.country} onChange={handleInputChange} />
        // </div>

        <div>
            {/* <b>Exo 1 : Informations locales (modifiables) :</b> */}
            {/* <p>
              Nom : <input type="text" name="name" value={person.name} onChange={handleInputChange} />
              <input type="number" name="age" value={person.age} onChange={handleInputChange} />
              <input type="text" name="email" value={person.email} onChange={handleInputChange} />
              <input type="text" name="country" value={person.country} onChange={handleInputChange} />
              <input type="button" value="Valider les modifs" onClick={handleInputChange}/>
              </p> */}


            <h2>Détails de la personne</h2>
            <p><b>Nom :</b> {person.name}</p>
            <input type="text" name="name" value={personTemp.name} onChange={handleInputChange} />
            <button onClick={() => handleValidateField('name')}>
                Valider les modifs
            </button>

            <p><b>Âge :</b> {person.age}</p>
            <input type="number" name="age" value={personTemp.age} onChange={handleInputChange} />
            <button onClick={() => handleValidateField('age')}>
                Valider les modifs
            </button>

            <p><b>Mail :</b> {person.email}</p>
            <input type="text" name="email" value={personTemp.email} onChange={handleInputChange} />
            <button onClick={() => handleValidateField('email')}>
                Valider les modifs
            </button>

            <p><b>Pays :</b> {person.country}</p>
            <input type="text" name="country" value={personTemp.country} onChange={handleInputChange} />
            <button onClick={() => handleValidateField('country')}>
                Valider les modifs
            </button>

            <br /><br />
            <Link to="/">⬅ Retour à la liste</Link>
        </div>
    );
}

export default PersonDetails;