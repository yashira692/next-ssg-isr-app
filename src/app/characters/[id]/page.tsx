import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCharacter,
  getCharacterCount,
  genderLabels,
  statusColors,
  statusLabels,
} from "@/lib/rickandmorty";

interface CharacterPageProps {
  params: Promise<{ id: string }>;
}

// ISR: la página se vuelve a generar como máximo cada 10 días (60*60*24*10 segundos)
export const revalidate = 864000;

// SSG: genera en el build una ruta estática por cada personaje (por id)
export async function generateStaticParams() {
  const total = await getCharacterCount();
  return Array.from({ length: total }, (_, i) => ({ id: String(i + 1) }));
}

export async function generateMetadata({ params }: CharacterPageProps): Promise<Metadata> {
  const { id } = await params;
  const character = await getCharacter(id);
  if (!character) return { title: "Personaje no encontrado" };
  return {
    title: `${character.name} - Rick and Morty`,
    description: `${character.name}: ${character.species} (${character.status})`,
  };
}

export default async function CharacterDetail({ params }: CharacterPageProps) {
  const { id } = await params;
  const character = await getCharacter(id);
  if (!character) notFound();

  // Número de cada episodio a partir de su URL (.../episode/28 -> 28)
  const episodes = character.episode.map((url) => url.split("/").pop());

  const fields = [
    { label: "Estado", value: statusLabels[character.status] },
    { label: "Especie", value: character.species },
    { label: "Tipo", value: character.type || "—" },
    { label: "Género", value: genderLabels[character.gender] },
    { label: "Origen", value: character.origin.name },
    { label: "Ubicación actual", value: character.location.name },
    { label: "Episodios", value: character.episode.length },
    { label: "Creado", value: new Date(character.created).toLocaleDateString("es-PE") },
  ];

  return (
    <div className="p-8">
      <div className="max-w-5xl mx-auto bg-slate-800/90 rounded-2xl shadow-2xl overflow-hidden border border-emerald-500/30">
        <div className="bg-linear-to-r from-emerald-700 to-lime-600 p-6">
          <h1 className="text-4xl font-bold text-white text-center">{character.name}</h1>
          <p className="text-white/90 text-center mt-1">Personaje #{character.id}</p>
        </div>

        <div className="p-8 flex flex-col md:flex-row gap-8">
          <div className="flex flex-col items-center gap-4">
            <Image
              src={character.image}
              alt={character.name}
              width={300}
              height={300}
              priority
              className="rounded-xl border-4 border-lime-400 shadow-lg"
            />
            <span
              className={`${statusColors[character.status]} text-white px-4 py-1 rounded-full font-semibold`}
            >
              {statusLabels[character.status]}
            </span>
          </div>

          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {fields.map((f) => (
                <div key={f.label} className="bg-slate-900/70 rounded-lg p-3">
                  <p className="text-lime-400 text-xs uppercase font-semibold">{f.label}</p>
                  <p className="text-white font-medium">{f.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 bg-slate-900/70 rounded-lg p-3">
              <p className="text-lime-400 text-xs uppercase font-semibold mb-2">
                Aparece en los episodios
              </p>
              <div className="flex flex-wrap gap-1.5">
                {episodes.map((ep) => (
                  <span key={ep} className="bg-emerald-800 text-white text-xs px-2 py-1 rounded">
                    EP {ep}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 text-xs text-slate-400 space-y-1 break-all">
              <p>
                <strong className="text-slate-300">URL del personaje:</strong> {character.url}
              </p>
              <p>
                <strong className="text-slate-300">URL del origen:</strong> {character.origin.url || "—"}
              </p>
              <p>
                <strong className="text-slate-300">URL de la ubicación:</strong> {character.location.url || "—"}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-900/60 flex gap-3">
          <Link
            href="/characters"
            className="bg-lime-500 hover:bg-lime-400 text-black font-bold py-3 px-6 rounded-lg transition"
          >
            ← Volver a personajes
          </Link>
          <Link
            href="/characters/search"
            className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Buscar otro
          </Link>
        </div>
      </div>
    </div>
  );
}
