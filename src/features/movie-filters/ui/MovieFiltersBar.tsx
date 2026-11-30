import {
  MOVIE_SORT_OPTIONS,
  useGenresQuery,
  type MovieSortBy,
} from "@/entities/movie";
import { useDebounce } from "@/shared/lib";
import { Button, ListBox, SearchField, Select } from "@heroui/react";
import { RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

const SORT_LABELS: Record<MovieSortBy, string> = {
  "popularity.desc": "Popularity: high to low",
  "popularity.asc": "Popularity: low to high",
  "vote_average.desc": "Rating: high to low",
  "vote_average.asc": "Rating: low to high",
  "primary_release_date.desc": "Newest first",
  "primary_release_date.asc": "Oldest first",
};

export interface MovieFiltersBarProps {
  query?: string;
  genreId?: number;
  sortBy?: MovieSortBy;
  onQueryChange: (query: string) => void;
  onGenreChange: (id: number | undefined) => void;
  onSortByChange: (sortBy: MovieSortBy) => void;
  onReset: () => void;
}

export const MovieFiltersBar = ({
  query,
  genreId,
  sortBy = "popularity.desc",
  onQueryChange,
  onGenreChange,
  onSortByChange,
  onReset,
}: MovieFiltersBarProps) => {
  const [searchValue, setSearchValue] = useState(query ?? "");
  const debouncedSearch = useDebounce(searchValue, 400);
  useEffect(() => {
    if (debouncedSearch === searchValue && debouncedSearch !== (query ?? ""))
      onQueryChange(debouncedSearch);
  }, [debouncedSearch, onQueryChange, searchValue, query]);

  const hasActiveFilters = Boolean(
    query || genreId || sortBy !== "popularity.desc",
  );
  const { data: genres = [], isLoading: isGenresLoading } = useGenresQuery();
  return (
    <div className="rounded-card border-border-subtle bg-surface grid grid-cols-1 gap-3 border p-3 sm:grid-cols-2 sm:p-4 md:flex md:flex-row md:items-center">
      <div className="w-full sm:col-span-2 md:col-span-1 md:flex-1">
        <SearchField
          value={searchValue}
          onChange={(value: string) => setSearchValue(value)}
          aria-label="Search movies"
        >
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search movies..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
      </div>
      <div className="w-full md:w-48">
        <Select
          aria-label="Filter by genre"
          value={genreId ? String(genreId) : "all"}
          onChange={(key) =>
            onGenreChange(!key || key === "all" ? undefined : Number(key))
          }
          isDisabled={isGenresLoading}
        >
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item id="all" textValue="All genres">
                All genres
              </ListBox.Item>
              {genres.map((genre) => (
                <ListBox.Item
                  key={String(genre.id)}
                  id={String(genre.id)}
                  textValue={genre.name}
                >
                  {genre.name}
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
        </Select>
      </div>
      <div className="w-full md:w-52">
        <Select
          aria-label="Sort movies"
          value={sortBy}
          onChange={(key) => {
            if (key) onSortByChange(key as MovieSortBy);
          }}
          isDisabled={Boolean(query)}
        >
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              {MOVIE_SORT_OPTIONS.map((option) => (
                <ListBox.Item
                  key={option}
                  id={option}
                  textValue={SORT_LABELS[option]}
                >
                  {SORT_LABELS[option]}
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
        </Select>
      </div>
      {hasActiveFilters && (
        <Button
          variant="ghost"
          onPress={() => {
            setSearchValue("");
            onReset();
          }}
          className="text-danger hover:bg-danger/10 shrink-0"
          aria-label="Reset filters"
        >
          <RotateCcw size={16} />
        </Button>
      )}
    </div>
  );
};
