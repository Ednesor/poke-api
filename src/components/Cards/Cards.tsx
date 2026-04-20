import type { IPoke } from "../../libs/interfaces/pokemon";
import Card from "../Card/Card";

interface CardProps {
    pokemones: IPoke[];
}

function Cards({ pokemones }: CardProps) {
    return (
        <div className="w-full bg-gray-50 min-h-screen">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6 max-w-300 m-auto">
                {pokemones.map((poke) => (
                    <Card key={poke.id} pokemon={poke} />
                ))}
            </div>
        </div>
    );
}

export default Cards;
