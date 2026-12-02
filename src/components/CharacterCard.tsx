import Image from "next/image";
import Link from "next/link";
import { Character } from "@/types/character";
import { statusColors, statusLabels } from "@/lib/rickandmorty";

export default function CharacterCard({ character }: { character: Character }) {
  return (
    <Link
      href={`/characters/${character.id}`}
      className="group bg-slate-800/80 rounded-xl overflow-hidden shadow-lg border border-emerald-500/20 hover:border-lime-400 hover:-translate-y-1 transition"
    >
      <Image
        src={character.image}
        alt={character.name}
        width={300}
        height={300}
        loading="lazy" // Carga de imágenes bajo demanda (Lazy Loading)
        className="w-full h-auto group-hover:opacity-90"
      />
      <div className="p-4">
        <h2 className="text-white font-bold text-lg truncate">{character.name}</h2>
        <p className="text-slate-300 text-sm flex items-center gap-2 mt-1">
          <span className={`w-2.5 h-2.5 rounded-full ${statusColors[character.status]}`} />
          {statusLabels[character.status]} – {character.species}
        </p>
        <p className="text-slate-400 text-xs mt-1">#{character.id}</p>
      </div>
    </Link>
  );
}
