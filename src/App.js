// importing react tools for state and side effects
import {useState, useEffect} from 'react';
// import logo from './logo.svg';
import './App.css';

function App() {
  //this is where we keep our characters data
 const[characters, setCharacters] = useState([]); 
// this is where the search bar is, the user is able to search for characters and change search terms to look for a new character,
// the character is characters, as the user searches, the setCharacters updates the character being shown based on the search term
// const [searchTerm, setSearchTerm] = useState(''); - decided to remove search bar because it was a bit more tricky to do for now
//this is where fetch the characters from the API
useEffect(() => {
  fetch('https://rickandmortyapi.com/api/character')
    .then(response => response.json())
    //turns raw response into usable data via json
    .then(data => setCharacters(data.results))
    //that data becomes my character information
    .catch(error => console.error('Error fetching data:', error));
    //if I run into an error, it will catch the error and show it in the console
}, []); // I was curious of where API comes from. So I reseached it and found out it was created by developers who logged info about Rick and Morty Characters 

  return (
    <div className="App">
      {/*<header className="App-header">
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
      {/* this the title of the app */}
      <h1>Rick and Morty TV Show Characters</h1>
      {/* this where the characters are listed */}
      <div className="character-list">
        {/* each character card like a mini profile */}
        {characters.map(character => (
          <div key={character.id} className="character-card">
            {/* display character's name, image, status, and species */}
            <h2>{character.name}</h2>
            <img src={character.image} alt={character.name} />
            <p>Status: {character.status}</p>
            <p>Species: {character.species}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
