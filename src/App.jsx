import { useState , useEffect} from 'react'
import Pokemon from './Pokemon';
import PokemonList from './PokemonList'
import './App.css'
import logo from './logo_pokebola.png'
function App() {


  const [url, setUrl] = useState('https://pokeapi.co/api/v2/pokemon?limit=8&offset=0');
  const [list, setList] = useState(null);

  useEffect(()=>{
      fetch(url)
      .then((resp)=>resp.json())
      .then((data)=> {
        setList(data);
      })
  },[url])


  const handleNext=()=>{
    {
      list.next && setUrl(list.next)
    }
  }

  const handlePrev=()=>{
    {
      list.previous && setUrl(list.previous)
    }
  }

  /*
  const [pokemon, setPokemon] = useState(null);

  const [id, setId] = useState(1);

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon/' + id)
      .then(response => response.json())
      .then(data => setPokemon(data));
    console.log( id);
  }, [id]);

  const handleNext = () => {
    setId(id + 1);
  }
  const handlePrevious = () => {
    if(id > 1)
    setId(id - 1);
  }
  */

  return (
    /* Para mostrar pokemon uno por uno con botones de next y previous  
    <div>
      <h1>Pokemon App</h1>
      {id > 1 ? <button onClick={handlePrevious}>Previous Pokemon</button> : <button disabled>Previous Pokemon</button>}
      <button onClick={handleNext}>Next Pokemon</button>
      {pokemon && <Pokemon key={pokemon.id} pokemon={pokemon} />}
    </div>
    */
   <div>
   {list && 
    <div>
      <div className="Title"><h1>Pokemon App</h1></div>
      <img  className="Logo" src={logo} alt='Pokeball'/>

      <div className="ButtonsContainer">
      {list.previous ? <button className="Buttons" onClick={handlePrev}>Anteriores</button> : <button disabled>Anteriores</button>}
      {list.next ? <button className="Buttons" onClick={handleNext}>Siguientes</button> : <button disabled>Siguientes</button>}
      </div>
      <PokemonList list={list.results} />
    </div>
  }
  </div>

  )
}

export default App
