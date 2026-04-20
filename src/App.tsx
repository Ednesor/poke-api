import { useState, useEffect } from "react";
import { type IPokeListItem, type IPoke } from "./libs/interfaces/pokemon.tsx";
import "./App.css";
import Cards from "./components/Cards/Cards.tsx";
import Loader from "./components/Loader/Loader.tsx";
import ErrorScreen from "./components/ErrorScreen/ErrorScreen.tsx";

function App() {
    const [pokemon, setPokemon] = useState<IPoke[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const api = "https://pokeapi.co/api/v2";

    const fetchPokemon = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const res = await fetch(`${api}/pokemon?limit=150&offset=0`);
            if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
            const data = await res.json();

            const results: IPokeListItem[] = data.results;

            const pokemons: IPoke[] = await Promise.all(
                results.map(async (poke) => {
                    const res = await fetch(poke.url);
                    if (!res.ok)
                        throw new Error(`HTTP Error al cargar ${poke.url}`);
                    const pokemonApi: IPoke = await res.json();
                    return pokemonApi;
                }),
            );

            setPokemon(pokemons);
        } catch (err) {
            const errorMessage =
                err instanceof Error
                    ? err.message
                    : "Error desconocido al cargar los Pokémon";
            setError(errorMessage);
            console.error("Error fetching pokemon:", err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        let isMounted = true;

        const initFetch = async () => {
            if (isMounted) {
                await fetchPokemon();
            }
        };

        initFetch();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <>
            {error ? (
                <ErrorScreen message={error} onRetry={fetchPokemon} />
            ) : isLoading ? (
                <Loader />
            ) : (
                <Cards pokemones={pokemon} />
            )}
        </>
    );
}

export default App;
