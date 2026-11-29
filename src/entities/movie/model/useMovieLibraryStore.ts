import type { Movie } from "./types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface MovieCollection {
  id: string;
  name: string;
  movieIds: number[];
}

interface MovieLibraryState {
  watchlistIds: number[];
  ratings: Record<number, number>;
  moviesById: Record<number, Movie>;
  collections: MovieCollection[];
  toggleWatchlist: (movie: Movie) => void;
  saveRating: (movie: Movie, rating: number) => void;
  createCollection: (name: string) => void;
  deleteCollection: (collectionId: string) => void;
  toggleCollectionMovie: (collectionId: string, movie: Movie) => void;
}

export const useMovieLibraryStore = create<MovieLibraryState>()(
  persist(
    (set) => ({
      watchlistIds: [],
      ratings: {},
      moviesById: {},
      collections: [],
      toggleWatchlist: (movie) =>
        set((state) => {
          const isInWatchlist = state.watchlistIds.includes(movie.id);
          return {
            watchlistIds: isInWatchlist
              ? state.watchlistIds.filter((id) => id !== movie.id)
              : [movie.id, ...state.watchlistIds],
            moviesById: { ...state.moviesById, [movie.id]: movie },
          };
        }),
      saveRating: (movie, rating) =>
        set((state) => ({
          ratings: { ...state.ratings, [movie.id]: rating },
          moviesById: { ...state.moviesById, [movie.id]: movie },
        })),
      createCollection: (name) =>
        set((state) => ({
          collections: [
            ...state.collections,
            { id: crypto.randomUUID(), name, movieIds: [] },
          ],
        })),
      deleteCollection: (collectionId) =>
        set((state) => ({
          collections: state.collections.filter(
            (collection) => collection.id !== collectionId,
          ),
        })),
      toggleCollectionMovie: (collectionId, movie) =>
        set((state) => {
          const collection = state.collections.find(
            (item) => item.id === collectionId,
          );
          if (!collection) return state;

          const isInCollection = collection.movieIds.includes(movie.id);
          return {
            moviesById: { ...state.moviesById, [movie.id]: movie },
            collections: state.collections.map((item) =>
              item.id === collectionId
                ? {
                    ...item,
                    movieIds: isInCollection
                      ? item.movieIds.filter((id) => id !== movie.id)
                      : [...item.movieIds, movie.id],
                  }
                : item,
            ),
          };
        }),
    }),
    { name: "movie-explorer-library" },
  ),
);
