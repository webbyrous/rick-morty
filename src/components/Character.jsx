
export default function Character(props) {
    // Vamos a recorrer los datos del array de objetos

    // Accedemos a la informacion de characters que está en App.jsx
  const {characters, setCharacters} = props;

    const resetCharacters = () => {
        console.log("Reseteando...");
        setCharacters(null);
    }


    return (
    <div className="characters">
        <h1>Personajes</h1>
        <span className="back-home" onClick={resetCharacters}>Volver a Home</span>
        <div className="container-characters">
            {characters.map((character, index) => (
               <div className="character-container" key={index}>
                <div>
                    <img src={character.image} alt={character.name} />
                </div>
                    <div>
                        <h3>{character.name}</h3>
                        <h6>
                            {character.status === "Alive" ? (
                                <>
                                    <span className="alive"></span>
                                    <span>Alive</span>
                                </>
                            ): (
                                <>
                                    <span className="dead"></span>
                                    <span>Dead</span>
                                </>
                            )}
                        </h6>
                        <p className="text-grey">Episodios: <span className="text-white">{character.episode.length}</span></p>
                        <p>
                            <span className="text-grey">Especie: </span>
                            <span className="text-white">{character.species}</span>
                        </p>
                    </div>
               </div>
            ))}
        </div>
        <span className="back-home"  onClick={resetCharacters}>Volver a la home</span>
    </div>
  )
}
