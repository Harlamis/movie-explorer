import type { ReactNode } from "react";
import type { Movie } from "../model/types";
import { Star } from "lucide-react";
import { Link } from "react-router";

export interface MovieCardProps {
  movie: Movie;
  actionSlot?: ReactNode;
}

export const MovieCard = ({ movie, actionSlot }: MovieCardProps) => {
  return (
    <article className="group border-border-subtle bg-surface hover:border-border-accent hover:bg-surface-elevated focus-within:ring-brand relative flex h-full w-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 focus-within:ring-2 hover:-translate-y-1 hover:shadow-xl">
      <div className="bg-surface-elevated relative aspect-2/3 w-full overflow-hidden">
        <img
          alt={movie.title}
          src={movie.posterUrl}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <span className="border-border-subtle bg-header-glass text-rating absolute top-2 left-2 z-10 inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-semibold backdrop-blur-md sm:top-3 sm:left-3 sm:px-2.5 sm:text-xs">
          <Star size={12} className="fill-current" />
          {movie.rating.toFixed(1)}
        </span>
        {actionSlot && (
          <div className="absolute top-2 right-2 z-20 rounded-xl sm:top-3 sm:right-3">
            {actionSlot}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-2.5 sm:p-4">
        <h3 className="text-primary group-hover:text-brand line-clamp-2 text-sm leading-snug font-semibold transition-colors sm:text-base">
          <Link
            to={`/movies/${movie.id}`}
            className="after:absolute after:inset-0 after:z-10 focus:outline-none"
          >
            {movie.title}
          </Link>
        </h3>
        <p className="text-muted text-xs font-medium">{movie.releaseYear}</p>
        <div className="mt-auto hidden flex-wrap gap-1.5 pt-2 sm:flex">
          {movie.genres.slice(0, 3).map((g) => (
            <span
              key={g}
              className="bg-brand-soft text-secondary rounded-full px-2.5 py-0.5 text-xs font-medium"
            >
              {g}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};
