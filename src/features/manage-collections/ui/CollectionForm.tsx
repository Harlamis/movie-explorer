import { useMovieLibraryStore } from "@/entities/movie";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";

const collectionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Use at least 2 characters.")
    .max(40, "Collection names must be 40 characters or fewer."),
});

type CollectionFormValues = z.infer<typeof collectionSchema>;

export const CollectionForm = () => {
  const createCollection = useMovieLibraryStore(
    (state) => state.createCollection,
  );
  const collections = useMovieLibraryStore((state) => state.collections);
  const form = useForm<CollectionFormValues>({
    resolver: zodResolver(collectionSchema),
    defaultValues: { name: "" },
  });
  const createMutation = useMutation({
    mutationFn: async (name: string) => createCollection(name),
    onSuccess: () => form.reset(),
  });

  const submit = form.handleSubmit(({ name }) => {
    if (
      collections.some(
        (collection) =>
          collection.name.toLocaleLowerCase() === name.toLocaleLowerCase(),
      )
    ) {
      form.setError("name", {
        type: "validate",
        message: "A collection with this name already exists.",
      });
      return;
    }
    createMutation.mutate(name);
  });

  return (
    <form
      className="bg-surface border-border-subtle rounded-card flex flex-col gap-3 border p-4 sm:flex-row sm:items-end"
      noValidate
      onSubmit={submit}
    >
      <div className="flex flex-1 flex-col gap-1.5">
        <label
          className="text-secondary text-sm font-medium"
          htmlFor="collection-name"
        >
          New collection
        </label>
        <input
          id="collection-name"
          type="text"
          placeholder="e.g. Weekend watchlist"
          aria-invalid={Boolean(form.formState.errors.name)}
          aria-describedby={
            form.formState.errors.name ? "collection-name-error" : undefined
          }
          className="border-border-subtle bg-surface text-primary focus:border-brand rounded-control border px-3 py-2 focus:outline-none"
          {...form.register("name")}
        />
        {form.formState.errors.name && (
          <p
            className="text-danger text-sm"
            id="collection-name-error"
            role="alert"
          >
            {form.formState.errors.name.message}
          </p>
        )}
      </div>
      <Button
        type="submit"
        variant="primary"
        isDisabled={createMutation.isPending}
      >
        {createMutation.isPending ? "Creating..." : "Create collection"}
      </Button>
      {createMutation.isError && (
        <p className="text-danger text-sm" role="alert">
          {createMutation.error.message}
        </p>
      )}
    </form>
  );
};
