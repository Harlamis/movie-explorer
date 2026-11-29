import { useMovieLibraryStore, type Movie } from "@/entities/movie";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";

const ratingSchema = z.object({
  rating: z.number().int().min(1, "Choose a rating from 1 to 10").max(10),
});

type RatingFormValues = z.infer<typeof ratingSchema>;

export interface MovieRatingFormProps {
  movie: Movie;
}

export const MovieRatingForm = ({ movie }: MovieRatingFormProps) => {
  const existingRating = useMovieLibraryStore(
    (state) => state.ratings[movie.id],
  );
  const saveRating = useMovieLibraryStore((state) => state.saveRating);
  const form = useForm<RatingFormValues>({
    resolver: zodResolver(ratingSchema),
    defaultValues: { rating: existingRating ?? 5 },
  });
  const ratingMutation = useMutation({
    mutationFn: async (rating: number) => saveRating(movie, rating),
  });

  return (
    <form
      className="flex flex-col gap-3"
      noValidate
      onSubmit={form.handleSubmit(({ rating }) =>
        ratingMutation.mutate(rating),
      )}
    >
      <label
        className="text-secondary text-sm font-medium"
        htmlFor="movie-rating"
      >
        Your rating (1-10)
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <input
          id="movie-rating"
          type="number"
          min={1}
          max={10}
          step={1}
          aria-invalid={Boolean(form.formState.errors.rating)}
          aria-describedby={
            form.formState.errors.rating ? "movie-rating-error" : undefined
          }
          className="border-border-subtle bg-surface text-primary focus:border-brand rounded-control w-20 border px-3 py-2 focus:outline-none"
          {...form.register("rating", { valueAsNumber: true })}
        />
        <Button
          type="submit"
          variant="secondary"
          isDisabled={ratingMutation.isPending}
        >
          {ratingMutation.isPending ? "Saving..." : "Save rating"}
        </Button>
      </div>
      {form.formState.errors.rating && (
        <p className="text-danger text-sm" id="movie-rating-error" role="alert">
          {form.formState.errors.rating.message}
        </p>
      )}
      {ratingMutation.isSuccess && (
        <p className="text-status-watched text-sm" role="status">
          Your rating has been saved.
        </p>
      )}
      {ratingMutation.isError && (
        <p className="text-danger text-sm" role="alert">
          {ratingMutation.error.message}
        </p>
      )}
    </form>
  );
};
