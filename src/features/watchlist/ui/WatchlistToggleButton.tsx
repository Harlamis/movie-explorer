import { useMovieLibraryStore, type Movie } from "@/entities/movie";
import { Button } from "@heroui/react";
import { BookmarkCheck, BookmarkPlus } from "lucide-react";

export interface WatchlistToggleButtonProps {
  movie: Movie;
}

export const WatchlistToggleButton = ({
  movie,
}: WatchlistToggleButtonProps) => {
  const isInWatchlist = useMovieLibraryStore((state) =>
    state.watchlistIds.includes(movie.id),
  );
  const toggleWatchlist = useMovieLibraryStore(
    (state) => state.toggleWatchlist,
  );

  return (
    <Button
      isIconOnly
      variant={isInWatchlist ? "secondary" : "tertiary"}
      aria-label={
        isInWatchlist
          ? `Remove ${movie.title} from watchlist`
          : `Add ${movie.title} to watchlist`
      }
      aria-pressed={isInWatchlist}
      onPress={() => toggleWatchlist(movie)}
    >
      {isInWatchlist ? <BookmarkCheck size={18} /> : <BookmarkPlus size={18} />}
    </Button>
  );
};
