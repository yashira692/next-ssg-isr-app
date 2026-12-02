"use client"; // Los Error Boundaries deben ser Client Components

import { useEffect } from "react";
import Link from "next/link";
import { MdErrorOutline } from "react-icons/md";

export default function PokemonError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Registrar el error en la consola (o en un servicio de monitoreo)
    console.error(error);
  }, [error]);

  return (
    <div className="flex items-center justify-center p-8 min-h-[70vh]">
      <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-lg text-center">
        <MdErrorOutline size={80} className="mx-auto text-red-500" />
        <h2 className="text-3xl font-bold text-gray-800 mt-4">
          ¡Ups! Algo salió mal
        </h2>
        <p className="text-gray-600 mt-3">
          No pudimos cargar la información del Pokémon. Es posible que el nombre
          no exista o que la PokeAPI no esté disponible.
        </p>
        {error.digest && (
          <p className="text-xs text-gray-400 mt-2">Código: {error.digest}</p>
        )}
        <div className="flex gap-3 justify-center mt-6">
          <button
            onClick={() => reset()}
            className="bg-purple-700 hover:bg-purple-900 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Reintentar
          </button>
          <Link
            href="/pokemon"
            className="bg-black hover:bg-gray-800 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Volver al Pokédex
          </Link>
        </div>
      </div>
    </div>
  );
}
