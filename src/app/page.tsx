import Link from "next/link";
import { IoGameController } from "react-icons/io5";
import { GiPortal } from "react-icons/gi";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-gray-900 to-purple-900 p-8">
      <h1 className="text-5xl font-bold text-white mb-3 text-center">Next.js – Enrutamiento y Páginas</h1>
      <p className="text-gray-300 mb-10 text-center">Laboratorio 10 · SSG, ISR y CSR · Yashira Rojas Alarcon</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        <Link
          href="/pokemon"
          className="bg-white rounded-2xl p-8 shadow-2xl hover:scale-105 transition text-center"
        >
          <IoGameController size={60} className="mx-auto text-purple-700" />
          <h2 className="text-2xl font-bold text-gray-800 mt-3">Pokédex</h2>
          <p className="text-gray-500 mt-1">Ejercicio 1 · ISR + generateStaticParams</p>
        </Link>
        <Link
          href="/characters"
          className="bg-slate-800 rounded-2xl p-8 shadow-2xl hover:scale-105 transition text-center border border-lime-400/40"
        >
          <GiPortal size={60} className="mx-auto text-lime-400" />
          <h2 className="text-2xl font-bold text-white mt-3">Rick and Morty</h2>
          <p className="text-slate-300 mt-1">Tarea · SSG, ISR y búsqueda CSR</p>
        </Link>
      </div>
    </main>
  );
}
