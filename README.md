# Videogames API

## To Do

### Project Setup

- [x] Create `.env` and `.env.example` (API base URL, etc.)
- [ ] Set up folder structure (`components`, `pages`, `routes`, `hooks`, `lib`, `types`, `services`)

### Styling and UI Libraries

- [ ] Install and configure Tailwind CSS
- [ ] Install and configure shadcn/ui

### Data Fetching Setup

- [ ] Install Axios
- [ ] Create Axios instance with base URL
- [ ] Install TanStack Query
- [ ] Set up `QueryClientProvider` at the app root
- [ ] Configure default query options (staleTime, retry, etc.)

### Types and API Layer

- [ ] Create TypeScript types/interfaces for `Videogame` (matching backend DTOs)
- [ ] Create API service functions (`getVideogames`, `getVideogameById`, `createVideogame`, `updateVideogame`, `deleteVideogame`)
- [ ] Create custom hooks with TanStack Query:
- [ ] `useVideogames` (list)
- [ ] `useCreateVideogame` (mutation)
- [ ] `useUpdateVideogame` (mutation)
- [ ] `useDeleteVideogame` (mutation)
- [ ] Handle cache invalidation after mutations (`queryClient.invalidateQueries`)

### Forms

- [ ] Install React Hook Form
- [ ] Install a validation resolver (`zod` + `@hookform/resolvers`)
- [ ] Create Zod schema for videogame form validation
- [ ] Build reusable `VideogameForm` component (create/edit modes)

### UI Components — Listing

- [ ]Create `VideogameCard` component
- [ ]Create `VideogameList`/`VideogameGrid` component
- [ ] Add loading states (skeletons)
- [ ] Add empty state (no results)
- [ ] Add error state (fetch failed)
