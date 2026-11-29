# Movie Explorer

Movie Explorer is a responsive single-page app for discovering movies with TMDB. Search and filter the catalog, inspect movie details, and maintain a personal watchlist, ratings, and collections.

## Features

- Search, genre filtering, sorting, and paginated movie discovery.
- TMDB movie detail pages with genres, release date, runtime, overview, and rating.
- Persistent watchlist, personal 1-10 ratings, and user-created collections.
- Validated forms using React Hook Form and Zod.
- Persistent light/dark theme.
- Loading, error, empty, retry, and mutation-pending states.
- Lazy-loaded routes and accessible controls.

## Tech stack

- React 19, TypeScript, Vite, Tailwind CSS, and HeroUI.
- React Router for routes and catalog query parameters.
- TanStack Query for TMDB server state.
- Zustand with persistence for client-owned library and theme state.
- Axios for HTTP; the movie repository maps TMDB responses to UI models.

## Local setup

Requirements: Node.js 22.22 or newer and npm.

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in all three TMDB settings:
   - `VITE_TMDB_API_URL`: TMDB API base URL, normally `https://api.themoviedb.org/3`.
   - `VITE_TMDB_IMAGE_URL`: TMDB image base URL, normally `https://image.tmdb.org/t/p`.
   - `VITE_TMDB_API_KEY`: your TMDB API Read Access Token.
3. Start the development server:

   ```sh
   npm run dev
   ```

Useful checks:

```sh
npm run build
npm run lint
```

Vite client environment variables are included in the browser bundle. Use a restricted TMDB token and do not commit `.env`.

## Architecture

The project follows Feature-Sliced Design:

- `app/` configures routing, query client, and the shared application layout.
- `pages/` composes route-level screens; each main screen is lazy-loaded.
- `features/` contains user actions such as movie filtering, watchlist toggling, rating, and collection management.
- `entities/movie/` owns movie models, TMDB DTO mapping, the repository, queries, reusable cards, and persisted movie-library state.
- `shared/` contains infrastructure shared across slices, including the HTTP client and debounce helper.

TMDB data is server state owned by TanStack Query and accessed through `movieRepository`. Watchlist entries, personal ratings, collections, and theme are client-owned state persisted in local storage by Zustand. Catalog filters and pagination are reflected in URL search parameters so they can be shared and restored.

## Deployment

The app is configured for Vercel SPA routing with `vercel.json`. To deploy:

1. Import this repository into Vercel.
2. Set `VITE_TMDB_API_URL`, `VITE_TMDB_IMAGE_URL`, and `VITE_TMDB_API_KEY` in the project environment variables.
3. Use `npm run build` as the build command and `dist` as the output directory.

## Live Demo

[https://movie-explorer-ten-jet.vercel.app](https://movie-explorer-ten-jet.vercel.app)
