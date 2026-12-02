import { Character, CharacterResponse } from "@/types/character";

export const API_URL = "https://rickandmortyapi.com/api/character";

// 10 días en segundos (ISR)
export const TEN_DAYS = 60 * 60 * 24 * 10;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * fetch con reintentos: la API de Rick and Morty responde 429 (Too Many Requests)
 * cuando el build genera cientos de páginas a la vez. Se espera y se reintenta.
 */
async function fetchConReintentos(
  url: string,
  options: RequestInit & { next?: { revalidate?: number } },
  intentos = 6
): Promise<Response> {
  for (let i = 0; i < intentos; i++) {
    const res = await fetch(url, options);
    if (res.status !== 429 && res.status < 500) return res;
    await sleep(1000 * 2 ** i); // 1s, 2s, 4s, 8s...
  }
  return fetch(url, options);
}

/**
 * Obtiene TODOS los personajes recorriendo todas las páginas del API.
 * cache: "force-cache" -> la respuesta se guarda en caché y se reutiliza (SSG).
 */
export async function getAllCharacters(): Promise<Character[]> {
  const first = await fetchConReintentos(API_URL, { cache: "force-cache" });
  if (!first.ok) throw new Error("Error al cargar los personajes");
  const firstData: CharacterResponse = await first.json();

  const pages = firstData.info.pages;
  const rest = await Promise.all(
    Array.from({ length: pages - 1 }, (_, i) =>
      fetchConReintentos(`${API_URL}?page=${i + 2}`, { cache: "force-cache" }).then(
        (res) => res.json() as Promise<CharacterResponse>
      )
    )
  );

  return [...firstData.results, ...rest.flatMap((page) => page.results)];
}

/** Total de personajes (para generar las rutas estáticas). */
export async function getCharacterCount(): Promise<number> {
  const res = await fetchConReintentos(API_URL, { cache: "force-cache" });
  const data: CharacterResponse = await res.json();
  return data.info.count;
}

/**
 * Obtiene un personaje por id con revalidación cada 10 días (ISR).
 * El API devuelve 20 personajes por página ordenados por id, así que el personaje N
 * está en la página ceil(N / 20). Se pide esa página (no el personaje suelto) para
 * que el build haga solo 42 peticiones en lugar de 826 y no se sature el API.
 * Devuelve null si el personaje no existe.
 */
export async function getCharacter(id: string): Promise<Character | null> {
  const num = Number(id);
  if (!Number.isInteger(num) || num < 1) return null;

  const page = Math.ceil(num / 20);
  const res = await fetchConReintentos(`${API_URL}?page=${page}`, {
    next: { revalidate: TEN_DAYS },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Error al cargar el personaje");

  const data: CharacterResponse = await res.json();
  return data.results.find((c) => c.id === num) ?? null;
}

export const statusColors: Record<string, string> = {
  Alive: "bg-green-500",
  Dead: "bg-red-500",
  unknown: "bg-gray-400",
};

export const statusLabels: Record<string, string> = {
  Alive: "Vivo",
  Dead: "Muerto",
  unknown: "Desconocido",
};

export const genderLabels: Record<string, string> = {
  Female: "Femenino",
  Male: "Masculino",
  Genderless: "Sin género",
  unknown: "Desconocido",
};
