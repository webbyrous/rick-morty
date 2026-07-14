import './App.css'
import Character from './components/Character';
import imageRickMorty from './img/rick-morty.png'
import { useState } from 'react';

function App() {
  const [characters, setCharacters] = useState(null);
  // Cuando se haga click en el botón queremos que haga una petición a la API para extrar la información de los personajes
  // Constante asíncrona para solicitar los datos
  const reqApi = async () => {
    console.log("Searching...");
    const api = await fetch(' https://rickandmortyapi.com/api/character');
    const characterApi = await api.json();
    setCharacters(characterApi.results);
    // Cuando se haga el request a la API queremos usar setCharacters con la info que hemos recibido
  }

  return (
      <header>
       <h1 className='title'>Rick & Morty</h1>
       {/* Necesitamos filtrar para que cuando characters sea null no muestre personajes, y cuando este lleno, mostremos los personajes unicamente */}
       { characters ? ( 
        <Character characters={characters} setCharacters = {setCharacters} />) : (
        <>
          <img src={imageRickMorty} alt="Rick & Morty" className='img-home' />
          {/* Llamamos a la función que usa la API */}
          <button onClick={reqApi} className='btn-search' >Buscar Personajes </button>
        </>
       )}
       
       {/* Importamos la imagen principal y la usamos */}
       
      </header>
  )
}

export default App
