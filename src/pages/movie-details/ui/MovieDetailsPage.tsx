import { useMovieDetailsQuery, useMovieLibraryStore } from "@/entities/movie";
import { MovieRatingForm } from "@/features/rate-movie";
import { MovieCollectionToggle } from "@/features/manage-collections";
import { WatchlistToggleButton } from "@/features/watchlist";
import { Button, Skeleton } from "@heroui/react";
import { ArrowLeft, Star } from "lucide-react";
import { Link, useParams } from "react-router";

export const MovieDetailsPage = () => {
  const { movieId: movieIdParam } = useParams();
  const movieId = Number(movieIdParam);
  const isValidMovieId = Number.isInteger(movieId) && movieId > 0;
  const {
    data: movie,
    isLoading,
    isError,
    error,
    refetch,
  } = useMovieDetailsQuery(movieId);
  const collections = useMovieLibraryStore((state) => state.collections);

  if (!isValidMovieId) {
    return (
      <div className="bg-surface border-border-subtle rounded-card border p-8 text-center">
        <h1 className="text-primary text-2xl font-bold">Movie not found</h1>
        <Link className="text-brand mt-4 inline-block" to="/movies">
          Back to movies
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="aspect-video w-full rounded-2xl" />
        <div className="flex flex-col gap-3">
          <Skeleton className="h-9 w-2/3 rounded-md" />
          <Skeleton className="h-5 w-1/3 rounded-md" />
          <Skeleton className="h-24 w-full rounded-md" />
        </div>
      </div>
    );
  }

  if (isError || !movie) {
    return (
      <div className="bg-surface border-border-subtle rounded-card flex flex-col items-center gap-4 border p-8 text-center">
        <h1 className="text-primary text-2xl font-bold">
          Could not load this movie
        </h1>
        <p className="text-secondary">
          {error instanceof Error
            ? error.message
            : "The movie details are unavailable."}
        </p>
        <Button variant="secondary" onPress={() => refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  return (
    <article className="flex flex-col gap-8">
      <Link
        to="/movies"
        className="text-secondary hover:text-primary inline-flex w-fit items-center gap-2 text-sm font-medium"
      >
        <ArrowLeft size={16} />
        Back to movies
      </Link>
      <div className="relative min-h-72 overflow-hidden rounded-2xl sm:min-h-96">
        <img
          src={movie.backdropUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/35 to-transparent" />
        <div className="relative flex min-h-72 flex-col justify-end gap-3 p-5 sm:min-h-96 sm:p-10">
          {movie.tagline && (
            <p className="text-sm text-white/80 italic">{movie.tagline}</p>
          )}
          <h1 className="max-w-3xl text-2xl font-bold text-white sm:text-5xl">
            {movie.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/85">
            <span>{movie.releaseYear}</span>
            {movie.runtime !== null && <span>{movie.runtime} min</span>}
            <span className="inline-flex items-center gap-1">
              <Star size={15} className="fill-current text-yellow-400" />
              {movie.rating.toFixed(1)}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="flex flex-col gap-6">
          <section aria-labelledby="overview-heading">
            <h2
              id="overview-heading"
              className="text-primary mb-2 text-xl font-bold"
            >
              Overview
            </h2>
            <p className="text-secondary leading-relaxed">{movie.overview}</p>
          </section>
          <section aria-labelledby="movie-info-heading">
            <h2
              id="movie-info-heading"
              className="text-primary mb-2 text-xl font-bold"
            >
              Movie information
            </h2>
            <dl className="text-secondary grid grid-cols-[minmax(6rem,auto)_1fr] gap-x-3 gap-y-2 text-sm sm:gap-x-4">
              <dt className="font-semibold">Original title</dt>
              <dd>{movie.originalTitle}</dd>
              <dt className="font-semibold">Release date</dt>
              <dd>{movie.releaseDate}</dd>
              <dt className="font-semibold">Genres</dt>
              <dd className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    className="bg-brand-soft text-brand rounded-full px-2.5 py-1"
                    key={genre}
                  >
                    {genre}
                  </span>
                ))}
              </dd>
            </dl>
          </section>
        </div>

        <aside className="bg-surface border-border-subtle rounded-card flex flex-col gap-6 border p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-primary text-lg font-bold">
              Your movie library
            </h2>
            <WatchlistToggleButton movie={movie} />
          </div>
          <MovieRatingForm movie={movie} />
          <section
            className="flex flex-col gap-3"
            aria-labelledby="collections-heading"
          >
            <h3 id="collections-heading" className="text-primary font-semibold">
              Collections
            </h3>
            {collections.length > 0 ? (
              <div className="flex flex-col items-start gap-2">
                {collections.map((collection) => (
                  <MovieCollectionToggle
                    key={collection.id}
                    collectionId={collection.id}
                    movie={movie}
                  />
                ))}
              </div>
            ) : (
              <p className="text-secondary text-sm">
                Create a collection on the{" "}
                <Link className="text-brand underline" to="/collections">
                  Collections page
                </Link>
                .
              </p>
            )}
          </section>
        </aside>
      </div>
    </article>
  );
};
