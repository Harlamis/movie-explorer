import { MovieCard, MovieCardSkeleton, useMoviesQuery } from "@/entities/movie";
import {
  MovieFiltersBar,
  useMovieFilterParams,
} from "@/features/movie-filters";
import { WatchlistToggleButton } from "@/features/watchlist";
import { Button } from "@heroui/react";

const SKELETON_COUNT = 20;

export const MoviesCatalogPage = () => {
  const { params, setQuery, setGenreId, setSortBy, setPage, resetFilters } =
    useMovieFilterParams();

  const { data, isLoading, isError, isPlaceholderData, refetch } =
    useMoviesQuery(params);
  const totalPages = Math.min(data?.totalPages ?? 0, 500);

  const changePage = (nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-5 py-2 sm:gap-6 sm:px-1 sm:py-6">
      <header className="flex flex-col gap-1">
        <h1 className="tracking-page text-primary text-2xl font-bold sm:text-3xl">
          Movies
        </h1>
        {data && (
          <p className="text-secondary text-sm">
            Total results: {data.totalResults}
          </p>
        )}
      </header>
      <MovieFiltersBar
        key={params.query ?? ""}
        query={params.query}
        genreId={params.genreId}
        sortBy={params.sortBy}
        onGenreChange={setGenreId}
        onQueryChange={setQuery}
        onReset={resetFilters}
        onSortByChange={setSortBy}
      />
      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <MovieCardSkeleton key={index} />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-card border-border-subtle bg-surface flex flex-col items-center gap-4 border p-8 text-center">
          <h2>An error occurred during loading.</h2>
          <Button variant="danger" onPress={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : !data || data.movies.length === 0 ? (
        <div className="rounded-card border-border-subtle bg-surface flex flex-col items-center gap-4 border p-8 text-center">
          <h2>Nothing found.</h2>
          <Button variant="ghost" onPress={() => resetFilters()}>
            Reset filters
          </Button>
        </div>
      ) : (
        <div
          className={`grid grid-cols-2 gap-3 sm:gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 ${isPlaceholderData ? "pointer-events-none opacity-60 transition-opacity" : ""}`}
        >
          {data.movies.map((movie) => (
            <MovieCard
              movie={movie}
              key={movie.id}
              actionSlot={<WatchlistToggleButton movie={movie} />}
            />
          ))}
        </div>
      )}
      {!isLoading && !isError && data && totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-4"
        >
          <Button
            variant="secondary"
            isDisabled={params.page <= 1}
            onPress={() => changePage(params.page - 1)}
          >
            Previous
          </Button>
          <span
            aria-live="polite"
            className="text-secondary text-sm font-medium"
          >
            Page {params.page} of {totalPages}
          </span>
          <Button
            variant="secondary"
            isDisabled={params.page >= totalPages}
            onPress={() => changePage(params.page + 1)}
          >
            Next
          </Button>
        </nav>
      )}
    </section>
  );
};

export const Component = MoviesCatalogPage;
