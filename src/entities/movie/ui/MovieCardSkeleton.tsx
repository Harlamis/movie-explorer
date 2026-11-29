import { Skeleton } from "@heroui/react";

export const MovieCardSkeleton = () => {
  return (
    <article
      aria-hidden="true"
      className="border-border-subtle bg-surface flex h-full w-full flex-col overflow-hidden rounded-2xl border"
    >
      <Skeleton className="bg-surface-elevated aspect-2/3 w-full rounded-none" />
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <Skeleton className="h-5 w-4/5 rounded-md" />
        <Skeleton className="mt-0.5 h-4 w-1/3 rounded-md" />
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
          <Skeleton className="h-5 w-14 rounded-full" />
        </div>
      </div>
    </article>
  );
};