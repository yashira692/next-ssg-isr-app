# Next.js – Enrutamiento y Páginas (Laboratorio 10)

Proyecto del curso **Desarrollo de Aplicaciones Web Avanzado** (TECSUP).
Autora: **Yashira Rojas Alarcon**

Aplicación hecha con **Next.js 16 (App Router)**, **TypeScript** y **Tailwind CSS** que muestra cómo usar las distintas formas de generar páginas: **SSG**, **ISR** y **CSR**.

## Contenido

### Ejercicio 1 – Pokédex (`/pokemon`)

- Lista de los 151 Pokémon de la [PokeAPI](https://pokeapi.co/) con revalidación cada 24 horas (**ISR**).
- Página de detalle por nombre (`/pokemon/[name]`) generada en el build con `generateStaticParams` (**SSG**).
- Imágenes con carga bajo demanda (`priority={false}`).
- Páginas personalizadas de error (`error.tsx`) y de ruta no encontrada (`not-found.tsx`).

### Tarea – Rick and Morty (`/characters`)

Usa la [API de Rick and Morty](https://rickandmortyapi.com/documentation).

| Ruta | Estrategia | Descripción |
|---|---|---|
| `/characters` | SSG (`cache: "force-cache"`) | Lista de los 826 personajes con imágenes en *lazy loading*. |
| `/characters/[id]` | SSG + ISR (cada 10 días) | Detalle de cada personaje con todos los campos del API. Se generan todas las rutas con `generateStaticParams`. |
| `/characters/search` | CSR (`useState` + `useEffect`) | Búsqueda en tiempo real por nombre, estado, tipo y género. |

**¿Por qué cada estrategia?**

- **SSG** en la lista: los personajes casi no cambian, así que se genera una vez y carga al instante.
- **ISR** en el detalle: las páginas se generan en el build y se actualizan solas cada 10 días sin volver a compilar todo el proyecto.
- **CSR** en la búsqueda: los resultados dependen de lo que escribe el usuario, por eso se consultan desde el navegador.

## Cómo ejecutarlo

```bash
npm install
npm run dev        # modo desarrollo -> http://localhost:3000
npm run build      # build de producción
npm start          # levantar el build
```

## Estructura principal

```
src/
├── app/
│   ├── page.tsx                  # Inicio
│   ├── not-found.tsx             # Página 404 personalizada
│   ├── pokemon/
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Lista (ISR)
│   │   ├── error.tsx             # Manejo de errores
│   │   └── [name]/page.tsx       # Detalle (SSG + ISR)
│   └── characters/
│       ├── layout.tsx
│       ├── page.tsx              # Lista (SSG)
│       ├── search/page.tsx       # Búsqueda (CSR)
│       └── [id]/page.tsx         # Detalle (SSG + ISR)
├── components/CharacterCard.tsx
├── lib/rickandmorty.ts           # Funciones para consumir la API
└── types/                        # Tipos de Pokémon y personajes
```

## Nota sobre el build

Al generar las 826 páginas de personajes, la API de Rick and Morty respondía `429 (Too Many Requests)`. Se resolvió con:

- una función `fetch` con reintentos;
- obtener cada personaje desde su página del API (20 por petición);
- limitar la concurrencia con `staticGenerationMaxConcurrency` en `next.config.ts`.
