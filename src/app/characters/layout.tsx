import { ReactNode } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { GiPortal } from "react-icons/gi";
import { IoSearch, IoPeople } from "react-icons/io5";

export const metadata: Metadata = {
  title: "Rick and Morty - Next.js",
  description: "Personajes de Rick and Morty con SSG, ISR y CSR",
};

export default function CharactersLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-emerald-950 to-slate-900">
      <nav className="bg-black/40 backdrop-blur-sm sticky top-0 z-50 border-b border-emerald-500/30">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/characters"
            className="text-white text-2xl font-bold hover:text-lime-400 transition"
          >
            <GiPortal size={32} className="inline-block text-lime-400" /> Rick and Morty
          </Link>
          <div className="flex gap-2">
            <Link
              href="/characters"
              className="text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition"
            >
              <IoPeople className="inline-block mr-1" /> Personajes
            </Link>
            <Link
              href="/characters/search"
              className="bg-lime-500 text-black font-semibold px-4 py-2 rounded-lg hover:bg-lime-400 transition"
            >
              <IoSearch className="inline-block mr-1" /> Buscar
            </Link>
          </div>
        </div>
      </nav>
      {children}
    </div>
  );
}
