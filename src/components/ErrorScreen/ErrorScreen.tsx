interface ErrorScreenProps {
    message?: string;
    onRetry: () => void;
}

function ErrorScreen({ message = "Error al cargar los Pokémon", onRetry }: ErrorScreenProps) {
    return (
        <div className="min-h-screen bg-linear-to-br from-red-500 via-red-600 to-red-700 flex items-center justify-center p-6">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
                {/* Error Icon */}
                <div className="flex justify-center mb-6">
                    <div className="relative w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                        <svg
                            className="w-12 h-12 text-red-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                    </div>
                </div>

                {/* Error Message */}
                <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
                    ¡Oops!
                </h2>
                <p className="text-gray-600 text-center mb-6">
                    {message}
                </p>

                {/* Helpful Text */}
                <p className="text-sm text-gray-500 text-center mb-6">
                    Por favor, verifica tu conexión a internet e intenta de nuevo.
                </p>

                {/* Retry Button */}
                <button
                    onClick={onRetry}
                    className="w-full bg-linear-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
                >
                    Intentar de Nuevo
                </button>
            </div>
        </div>
    );
}

export default ErrorScreen;
