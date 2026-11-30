import { MovieCard, useMovieLibraryStore } from "@/entities/movie";
import { WatchlistToggleButton } from "@/features/watchlist";
import { Link } from "react-router";

export const WatchlistPage = () => {
  const watchlistIds = useMovieLibraryStore((state) => state.watchlistIds);
  const moviesById = useMovieLibraryStore((state) => state.moviesById);
  const movies = watchlistIds
    .map((id) => moviesById[id])
    .filter((movie) => movie !== undefined);

  return (
    <section className="flex flex-col gap-6">
      <header>
        <h1 className="text-primary text-3xl font-bold">Your watchlist</h1>
        <p className="text-secondary mt-2">
          {movies.length} {movies.length === 1 ? "movie" : "movies"} saved for
          later.
        </p>
      </header>
      {movies.length === 0 ? (
        <div className="bg-surface border-border-subtle rounded-card flex flex-col items-center gap-3 border p-10 text-center">
          <h2 className="text-primary text-xl font-semibold">
            Your watchlist is empty
          </h2>
          <p className="text-secondary">
            Save movies from the catalog to find them here.
          </p>
          <Link className="text-brand font-semibold" to="/movies">
            Explore movies
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              actionSlot={<WatchlistToggleButton movie={movie} />}
            />
          ))}
        </div>
      )}
    </section>
  );
};
