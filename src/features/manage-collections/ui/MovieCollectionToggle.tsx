import { useMovieLibraryStore, type Movie } from "@/entities/movie";
import { Button } from "@heroui/react";

export interface MovieCollectionToggleProps {
  collectionId: string;
  movie: Movie;
}

export const MovieCollectionToggle = ({
  collectionId,
  movie,
}: MovieCollectionToggleProps) => {
  const collection = useMovieLibraryStore((state) =>
    state.collections.find((item) => item.id === collectionId),
  );
  const toggleMovie = useMovieLibraryStore(
    (state) => state.toggleCollectionMovie,
  );
  if (!collection) return null;

  const isIncluded = collection.movieIds.includes(movie.id);
  return (
    <Button
      variant={isIncluded ? "secondary" : "tertiary"}
      aria-pressed={isIncluded}
      onPress={() => toggleMovie(collectionId, movie)}
    >
      {isIncluded ? "Remove from" : "Add to"} {collection.name}
    </Button>
  );
};
