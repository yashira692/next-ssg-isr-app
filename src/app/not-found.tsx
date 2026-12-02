import Link from "next/link";
import { TbError404 } from "react-icons/tb";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 to-purple-900 p-8">
      <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-lg text-center">
        <TbError404 size={110} className="mx-auto text-purple-700" />
        <h2 className="text-3xl font-bold text-gray-800">Página no encontrada</h2>
        <p className="text-gray-600 mt-3">
          La ruta que buscas no existe. Revisa la dirección o vuelve al inicio.
        </p>
        <div className="flex gap-3 justify-center mt-6">
          <Link
            href="/"
            className="bg-purple-700 hover:bg-purple-900 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Ir al inicio
          </Link>
          <Link
            href="/pokemon"
            className="bg-black hover:bg-gray-800 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Ver Pokédex
          </Link>
        </div>
      </div>
    </div>
  );
}
