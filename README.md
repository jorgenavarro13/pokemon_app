# Pokemon App
Bienvenido a mi app de Pokemon :D
Jorge Arturo Montiel Navarro

App de React que consume la [PokéAPI](https://pokeapi.co/) para mostrar una lista de Pokémon en tarjetas con estilo inspirado en los juegos clásicos.

## Stack

- **React 19** — UI con componentes funcionales
- **Vite** (rolldown-vite) — bundler y dev server
- **PokéAPI** — `https://pokeapi.co/api/v2/pokemon` — REST API pública, sin autenticación

## Correr el proyecto

```bash
npm install
npm run dev
```

## Comando `pokemon` en la terminal (Windows)

Para abrir la app directamente desde la terminal con `pokemon`, crea un archivo `.bat` y agrégalo al PATH:

1. Crea `pokemon.bat` en alguna carpeta (ej. `C:\scripts\`):

```bat
@echo off
cd /d "C:\ruta\al\proyecto"
start http://localhost:5173
npm run dev
```

2. Agrega esa carpeta al PATH del sistema:
   - Busca **"Variables de entorno"** en el menú inicio
   - En **Path** del usuario, agrega `C:\scripts\`

3. Abre una terminal nueva y escribe `pokemon` — levanta el dev server y abre el navegador.
