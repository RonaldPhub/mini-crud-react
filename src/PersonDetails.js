import React, { useState } from 'react';

function PersonDetails(props) {
    const [person, setPerson] = useState({
        name: 'Cristano Ronaldo',
        age: 38,
        email: 'cronaldo@vaiportugues.pt',
        country: 'Portual',
    });

    const handleSavePerson (){} 
    return (
        <div>
            <label for='name'>Nom </label> <br></br>
            <input type='text' id='name' value={person.name}/> <br></br>
            
            <label for='age'>Age </label> <br></br>
            <input type='text' id='age' value={person.age}/> <br></br> 
            
            <label for='email'>Email </label> <br></br>
            <input type='text' id='email' value={person.email}/> <br></br>
            
            <label for='country'>Pay </label> <br></br>
            <input type='text' id='pay' value={person.country}/> <br></br>

            <button onClick={handleSavePerson}>Sauvegarde</button>

        </div>
    );
}

export default PersonDetails;