"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Character, CharacterResponse } from "@/types/character";
import { API_URL } from "@/lib/rickandmorty";
import CharacterCard from "@/components/CharacterCard";
import { IoSearch } from "react-icons/io5";

// Búsqueda en tiempo real (CSR): se ejecuta en el navegador con useState y useEffect.
export default function SearchPage() {
  // useSearchParams necesita estar dentro de <Suspense>
  return (
    <Suspense fallback={<p className="p-8 text-white">Cargando buscador...</p>}>
      <Search />
    </Suspense>
  );
}

function Search() {
  // Los filtros iniciales se pueden pasar por la URL (ej. /characters/search?name=rick)
  const searchParams = useSearchParams();
  const [name, setName] = useState(searchParams.get("name") ?? "");
  const [status, setStatus] = useState(searchParams.get("status") ?? "");
  const [type, setType] = useState(searchParams.get("type") ?? "");
  const [gender, setGender] = useState(searchParams.get("gender") ?? "");
  const [results, setResults] = useState<Character[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Espera 400 ms después de la última tecla antes de consultar el API (debounce)
    const timer = setTimeout(async () => {
      const params = new URLSearchParams();
      if (name) params.set("name", name);
      if (status) params.set("status", status);
      if (type) params.set("type", type);
      if (gender) params.set("gender", gender);

      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_URL}/?${params.toString()}`);
        if (res.status === 404) {
          setResults([]);
          setTotal(0);
          setError("No se encontraron personajes con esos filtros.");
          return;
        }
        const data: CharacterResponse = await res.json();
        setResults(data.results);
        setTotal(data.info.count);
      } catch {
        setError("Error al consultar la API.");
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [name, status, type, gender]);

  const inputClass =
    "w-full bg-slate-800 text-white border border-emerald-500/40 rounded-lg px-4 py-3 focus:outline-none focus:border-lime-400";

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
          <IoSearch size={38} className="inline-block text-lime-400" /> Buscar personajes
        </h1>
        <p className="text-slate-300 mb-6">
          Búsqueda en tiempo real (CSR) por nombre, estado, tipo y género.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <input
            className={inputClass}
            placeholder="Nombre (ej. rick)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <select className={inputClass} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Estado: todos</option>
            <option value="alive">Vivo</option>
            <option value="dead">Muerto</option>
            <option value="unknown">Desconocido</option>
          </select>
          <input
            className={inputClass}
            placeholder="Tipo (ej. Parasite)"
            value={type}
            onChange={(e) => setType(e.target.value)}
          />
          <select className={inputClass} value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="">Género: todos</option>
            <option value="female">Femenino</option>
            <option value="male">Masculino</option>
            <option value="genderless">Sin género</option>
            <option value="unknown">Desconocido</option>
          </select>
        </div>

        <p className="text-slate-300 mb-4">
          {loading ? "Buscando..." : error ? error : `${total} resultados (se muestran los primeros ${results.length})`}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {results.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      </div>
    </div>
  );
}
