import Pokemon from './Pokemon';
export default function PokemonList({list}) {

    list.map((pokemon)=>{
        console.log(pokemon.name);
    })

  return (
    <div className="pokemon-grid">
        {list.map((pokemon)=>{
            return(
                <div key={pokemon.name}>
                    <Pokemon key={pokemon.name} pokemon={pokemon} />
                </div>
            )
        })}
    </div>
  )
}



