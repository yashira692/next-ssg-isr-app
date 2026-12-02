import { getAllCharacters } from "@/lib/rickandmorty";
import CharacterCard from "@/components/CharacterCard";
import { IoPeople } from "react-icons/io5";

// Página principal de personajes.
// Se renderiza en el servidor (Server Component) y la petición usa
// cache: "force-cache", por lo que en el build se genera como página estática (SSG).
export default async function CharactersPage() {
  const characters = await getAllCharacters();

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
          <IoPeople size={40} className="inline-block text-lime-400" /> Personajes
        </h1>
        <p className="text-slate-300 mb-8">
          {characters.length} personajes obtenidos de la API de Rick and Morty
          (SSG con <code className="text-lime-400">force-cache</code> e imágenes
          con lazy loading).
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      </div>
    </div>
  );
}
