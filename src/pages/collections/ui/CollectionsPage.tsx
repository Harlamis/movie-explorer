import { MovieCard, useMovieLibraryStore } from "@/entities/movie";
import { CollectionForm } from "@/features/manage-collections";
import { Button } from "@heroui/react";
import { Trash2, X } from "lucide-react";
import { Link } from "react-router";

export const CollectionsPage = () => {
  const collections = useMovieLibraryStore((state) => state.collections);
  const moviesById = useMovieLibraryStore((state) => state.moviesById);
  const deleteCollection = useMovieLibraryStore(
    (state) => state.deleteCollection,
  );
  const toggleCollectionMovie = useMovieLibraryStore(
    (state) => state.toggleCollectionMovie,
  );

  return (
    <section className="flex flex-col gap-6">
      <header>
        <h1 className="text-primary text-3xl font-bold">Your collections</h1>
        <p className="text-secondary mt-2">
          Build and manage personal movie lists.
        </p>
      </header>
      <CollectionForm />
      {collections.length === 0 ? (
        <div className="bg-surface border-border-subtle rounded-card p-8 text-center">
          <h2 className="text-primary text-xl font-semibold">
            No collections yet
          </h2>
          <p className="text-secondary mt-2">
            Create a collection above, then add movies from their detail pages.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {collections.map((collection) => {
            const movies = collection.movieIds
              .map((id) => moviesById[id])
              .filter((movie) => movie !== undefined);
            return (
              <section
                key={collection.id}
                className="flex flex-col gap-4"
                aria-labelledby={`collection-${collection.id}`}
              >
                <header className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2
                      id={`collection-${collection.id}`}
                      className="text-primary text-xl font-bold"
                    >
                      {collection.name}
                    </h2>
                    <p className="text-muted mt-1 text-sm">
                      {movies.length} {movies.length === 1 ? "movie" : "movies"}
                    </p>
                  </div>
                  <Button
                    variant="danger"
                    onPress={() => deleteCollection(collection.id)}
                  >
                    <Trash2 size={16} />
                    Delete collection
                  </Button>
                </header>
                {movies.length === 0 ? (
                  <div className="bg-surface border-border-subtle rounded-card p-6 text-center">
                    <p className="text-secondary">
                      This collection is empty.{" "}
                      <Link className="text-brand underline" to="/movies">
                        Browse movies
                      </Link>{" "}
                      and add one from its details.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3 sm:gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {movies.map((movie) => (
                      <MovieCard
                        key={movie.id}
                        movie={movie}
                        actionSlot={
                          <Button
                            isIconOnly
                            variant="danger"
                            aria-label={`Remove ${movie.title} from ${collection.name}`}
                            onPress={() =>
                              toggleCollectionMovie(collection.id, movie)
                            }
                          >
                            <X size={18} />
                          </Button>
                        }
                      />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </section>
  );
};
