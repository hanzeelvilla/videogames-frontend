# Videogames API

Frontend para gestionar una colección de videojuegos (listar, crear, editar y eliminar), construido con React, TypeScript, Vite, TanStack Query, React Hook Form + Zod y shadcn/ui.

## Requisitos

- Node.js 20+
- pnpm

## Instalación

```bash
pnpm install
```

## Configuración

Copia el archivo de variables de entorno de ejemplo:

```bash
cp .env.example .env
```

Y ajusta la URL del backend en `.env`:

```
VITE_API_URL=http://localhost:3000
```

La app consume la API en `${VITE_API_URL}/api/videogames`, así que el backend debe estar corriendo en esa URL antes de levantar el frontend.

## Correr el proyecto

```bash
pnpm dev       # servidor de desarrollo
pnpm build     # type-check + build de producción
pnpm preview   # sirve el build de producción
pnpm lint      # linter
```

## To Do

### Project Setup

- [x] Create `.env` and `.env.example` (API base URL, etc.)
- [x] Set up folder structure

### Styling and UI Libraries

- [x] Install and configure Tailwind CSS
- [x] Install and configure shadcn/ui

### Data Fetching Setup

- [x] Install Axios
- [x] Create Axios instance with base URL
- [x] Install TanStack Query
- [x] Set up `QueryClientProvider` at the app root
- [x] Configure default query options (staleTime, retry, etc.)

### Types and API Layer

- [x] Create TypeScript types/interfaces for `Videogame` (matching backend DTOs)
- [x] Create API service functions (`getVideogames`, `createVideogame`, `updateVideogame`, `deleteVideogame`)
- [x] Handle cache invalidation after mutations (`queryClient.invalidateQueries`)

### Forms

- [x] Install React Hook Form
- [x] Install a validation resolver (`zod` + `@hookform/resolvers`)
- [x] Create Zod schema for videogame form validation
- [x] Build reusable `VideogameForm` component (create/edit modes)

### UI Components — Listing

- [x] Create `VideogameCard` component
- [x] List all videogames
