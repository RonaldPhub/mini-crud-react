// import logo from './logo.svg';
import { useState } from "react";
import './App.css';
import Person from './Person';

function App() {

  const [peoples, setPeople] = useState([
    { id: 1, name: 'Alice', age: 30 },
    { id: 2, name: 'Bob', age: 25 }
  ]);

  return (
    <div className="App">
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
      {/* TP1 */}
      <div>
        <h1>Mon Premier Composant React</h1>
        <h3>Table des personnages</h3>

      </div>
      {/* <Person nom1="Ronald" age1={25} nom2="Jer" age2={40} /> */}

        {peoples.map((people) => (
          <Person id={people.id} name={people.name} age={people.age} pers={people}/>
        ))}


    </div>
  );
}

export default App;
