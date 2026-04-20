import { useState, useEffect } from 'react';
import { type IPokeListItem, type IPoke } from './libs/interfaces/pokemon.tsx';
import './App.css';
import Cards from './components/Cards/Cards.tsx';

function App() {
  const [pokemon, setPokemon] = useState<IPoke[]>([]);
  const api = 'https://pokeapi.co/api/v2';

  useEffect(() => {
    const fetchPokemon = async () => {
      const res = await fetch(`${api}/pokemon?limit=20&offset=0`);
      const data = await res.json();

      const results: IPokeListItem[] = data.results;

      const pokemons: IPoke[] = await Promise.all(
        results.map(async (poke) => {
          const res = await fetch(poke.url);
          const pokemonApi: IPoke = await res.json();
          return pokemonApi;
        })
      );

      setPokemon(pokemons);
    };

    fetchPokemon();
  }, []);

  return (
    <>
      <Cards pokemones={pokemon} />
    </>
  );
}

export default App;
