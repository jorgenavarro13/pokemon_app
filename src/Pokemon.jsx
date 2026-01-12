import { useState, useEffect } from 'react'
import './Pokemon.css'
const Pokemon = ({ pokemon }) => {

  const [details, setDetails] = useState(null);

  useEffect(() => {
    fetch(pokemon.url)
      .then((resp) => resp.json())
      .then((data) => {
        setDetails(data);
      })
  }, [pokemon.url]);


  return (
    <div className="pokemon-container">
        <div className="pokemon-card">
          <div className="pokemon-name">{details?.name}</div>
          <div className="pokemon-id">{details?.id}</div>

        <div className="pokemon-img">
          <img src={details?.sprites.front_default} alt={details?.name} />
        </div>

    </div>
    </div>
  )
}

export default Pokemon;