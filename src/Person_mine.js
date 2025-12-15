import { useState } from "react";
import './Person.css'
function Person(props) {
    const [age, setAge] = useState(props.age);
    // const [age2, setAge2] = useState(props.age2);
    return (
        <div>
            {/* <table>
                <tr>
                    <th>Nom</th>
                    <th>Age</th>
                    <th>Modifiants d'age</th>
                </tr>
                <tr>
                    <td>{props.name}</td>
                    <td>{age}</td>
                    <td>
                        <button onClick={() => setAge(age + 1)}>Augmenter age</button>
                        <button onClick={() => setAge(age - 1)}>Diminuer age</button>
                    </td>
                </tr>
                <tr>
                    <td>{props.nom2}</td>
                    <td>{age2}</td>
                    <td>
                        <button onClick={() => setAge2(age2 + 1)}>Augmenter age</button>
                        <button onClick={() => setAge2(age2 - 1)}>Diminuer age</button>
                    </td>
                </tr>
            </table> */}
            {/* <p>{props.name}</p> */}
            
            

            <p>Nom : {props.name}({age})</p>
            <button onClick={() => setAge(age + 1)}>Augmenter age</button>
            <button onClick={() => setAge(age - 1)}>Diminuer age</button>
            <button >Supprimer</button>

        </div>
    );
}

export default Person;