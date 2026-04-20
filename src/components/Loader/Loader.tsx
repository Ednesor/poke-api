function Loader() {
    return (
        <div className="min-h-screen bg-linear-to-br from-red-500 via-red-600 to-red-700 flex items-center justify-center">
            <div className="flex flex-col items-center gap-6">
                <div className="relative w-24 h-24">
                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-white border-r-white animate-spin" />
                    <div className="absolute inset-2 rounded-full border-4 border-white/30" />
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg" />
                </div>

                <div className="text-center">
                    <h2 className="text-2xl font-black text-white mb-2 drop-shadow-lg tracking-wider">
                        Cargando Pokémon
                    </h2>
                    <p className="text-red-100 text-sm font-semibold">
                        Preparando tu Pokedex...
                    </p>
                </div>

                <div className="flex gap-2">
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
                </div>
            </div>
        </div>
    );
}

export default Loader;
