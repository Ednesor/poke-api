import type { IPoke } from "../../libs/interfaces/pokemon";

interface CardProp {
    pokemon: IPoke;
}

function Card({ pokemon }: CardProp) {
    // Tomamos el tipo principal para el color de fondo (opcional)
    const mainType = pokemon.types[0]?.type.name || "normal";

    const typeColorMap: Record<string, string> = {
        normal: "bg-gray-100",
        fighting: "bg-red-100",
        flying: "bg-blue-100",
        poison: "bg-purple-100",
        ground: "bg-yellow-100",
        rock: "bg-amber-100",
        bug: "bg-lime-100",
        ghost: "bg-indigo-100",
        steel: "bg-slate-100",
        fire: "bg-orange-100",
        water: "bg-cyan-100",
        grass: "bg-emerald-100",
        electric: "bg-yellow-50",
        psychic: "bg-pink-100",
        ice: "bg-blue-50",
        dragon: "bg-violet-100",
        dark: "bg-gray-200",
        fairy: "bg-rose-100",
    };

    const bgColor = typeColorMap[mainType] || typeColorMap.normal;

    return (
        <div className={`max-w-sm rounded-2xl overflow-hidden shadow-lg ${bgColor} border border-gray-100 hover:shadow-2xl transition-shadow duration-300 group`}>
            <div className="relative p-6 pb-0 flex justify-between items-center">
                <h2 className="text-2xl font-bold capitalize text-gray-800 tracking-tight">
                    {pokemon.name}
                </h2>
                <span className="text-sm font-mono font-bold text-gray-400">
                    #{pokemon.id.toString().padStart(3, "0")}
                </span>
            </div>

            <div className="relative flex justify-center py-4 bg-linear-to-b from-transparent to-gray-50">
                <div className="absolute inset-0 bg-blue-500/5 rounded-full scale-75 blur-3xl group-hover:bg-blue-500/10 transition-colors" />
                <img
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
                    alt={pokemon.name}
                    className="w-40 h-40 z-10 transform group-hover:scale-110 transition-transform duration-300"
                />
            </div>

            <div className="p-6 pt-2">
                <div className="flex gap-2 mb-4">
                    {pokemon.types.map((t) => (
                        <span
                            key={t.slot}
                            className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-gray-100 text-gray-600"
                        >
                            {t.type.name}
                        </span>
                    ))}
                </div>
                <div className="grid grid-cols-2 gap-4 py-3 border-y border-gray-100">
                    <div className="text-center">
                        <p className="text-xs text-gray-400 uppercase font-medium">
                            Peso
                        </p>
                        <p className="text-sm font-bold text-gray-700">
                            {pokemon.weight / 10} kg
                        </p>
                    </div>
                    <div className="text-center border-l border-gray-100">
                        <p className="text-xs text-gray-400 uppercase font-medium">
                            Altura
                        </p>
                        <p className="text-sm font-bold text-gray-700">
                            {pokemon.height / 10} m
                        </p>
                    </div>
                </div>
                <div className="mt-4 space-y-2">
                    {pokemon.stats.slice(0, 3).map((s) => (
                        <div
                            key={s.stat.name}
                            className="flex items-center justify-between"
                        >
                            <span className="text-xs text-gray-500 capitalize">
                                {s.stat.name.replace("-", " ")}
                            </span>
                            <div className="flex items-center gap-2">
                                <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-blue-400 rounded-full"
                                        style={{
                                            width: `${(s.base_stat / 150) * 100}%`,
                                        }}
                                    />
                                </div>
                                <span className="text-xs font-bold text-gray-600 w-6 text-right">
                                    {s.base_stat}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Card;
