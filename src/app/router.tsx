import { createBrowserRouter, Navigate } from "react-router";
import { PageLoader } from "./page-loader";
import { AppLayout } from "./AppLayout";

export const router = createBrowserRouter([
  {
    hydrateFallbackElement: <PageLoader />,
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to={"/movies"} replace />,
      },
      {
        path: "movies",
        lazy: () => import("@/pages/catalog"),
      },
      {
        path: "movies/:movieId",
        lazy: () => import("@/pages/movie-details"),
      },
      {
        path: "collections",
        lazy: () => import("@/pages/collections"),
      },
      {
        path: "watchlist",
        lazy: () => import("@/pages/watchlist"),
      },
      {
        path: "*",
        lazy: () => import("@/pages/NotFoundPage"),
      },
    ],
  },
]);
