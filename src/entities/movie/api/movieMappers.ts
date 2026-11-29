import type {
  Genre,
  Movie,
  MovieDetails,
  MoviesPageResult,
} from "../model/types";
import type {
  TmdbGenreDto,
  TmdbMovieDetailsDto,
  TmdbMovieDto,
  TmdbPaginatedResponseDto,
} from "./dto";

const TMDB_IMAGE_BASE_URL =
  import.meta.env.VITE_TMDB_IMAGE_URL || "https://image.tmdb.org/t/p";
const POSTER_SIZE = "w500";
const FALLBACK_POSTER_URL =
  "https://placehold.co/500x750/18181b/a1a1aa?text=No+Poster";
const FALLBACK_BACKDROP_URL =
  "https://placehold.co/1280x720/18181b/a1a1aa?text=No+Backdrop";

const getImageUrl = (path: string | null, fallback: string, size: string) =>
  path ? `${TMDB_IMAGE_BASE_URL}/${size}${path}` : fallback;

export const mapGenresToMap = (genres: TmdbGenreDto[]): Map<number, string> => {
  return new Map(genres.map((genre) => [genre.id, genre.name]));
};

export const mapGenreDtoToDomain = (dto: TmdbGenreDto): Genre => {
  return {
    id: dto.id,
    name: dto.name,
  };
};

export const mapMovieDtoToDomain = (
  dto: TmdbMovieDto,
  genresMap: Map<number, string>,
): Movie => {
  // We use type predicate to tell the compiler that name is of <string> type and not of <string | undefined>
  const genres = dto.genre_ids
    .map((id) => genresMap.get(id))
    .filter((name): name is string => Boolean(name));
  return {
    id: dto.id,
    title: dto.title,
    posterUrl: getImageUrl(dto.poster_path, FALLBACK_POSTER_URL, POSTER_SIZE),
    // We only need a year so we slice release date
    releaseYear: dto.release_date?.slice(0, 4) || "N/A",
    rating: Number(dto.vote_average.toFixed(1)),
    genres: genres,
    overview: dto.overview || "No description available.",
  };
};

export const mapMovieDetailsDtoToDomain = (
  dto: TmdbMovieDetailsDto,
): MovieDetails => ({
  id: dto.id,
  title: dto.title,
  posterUrl: getImageUrl(dto.poster_path, FALLBACK_POSTER_URL, POSTER_SIZE),
  backdropUrl: getImageUrl(dto.backdrop_path, FALLBACK_BACKDROP_URL, "w1280"),
  releaseYear: dto.release_date?.slice(0, 4) || "N/A",
  releaseDate: dto.release_date || "Unknown",
  rating: Number(dto.vote_average.toFixed(1)),
  genres: dto.genres.map((genre) => genre.name),
  overview: dto.overview || "No description available.",
  originalTitle: dto.original_title,
  runtime: dto.runtime,
  tagline: dto.tagline,
});

export const mapMoviesPageDtoToDomain = (
  dto: TmdbPaginatedResponseDto<TmdbMovieDto>,
  genresMap: Map<number, string>,
): MoviesPageResult => {
  return {
    movies: dto.results.map((movieDto) =>
      mapMovieDtoToDomain(movieDto, genresMap),
    ),
    page: dto.page,
    // TMDB does not allow more than 500 pages on free plan
    totalPages: Math.min(dto.total_pages, 500),
    totalResults: dto.total_results,
  };
};
