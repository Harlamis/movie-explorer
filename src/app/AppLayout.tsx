import { Suspense } from "react";
import { Link, NavLink, Outlet } from "react-router";
// Vercel won't deploy unless i name page loader with snake-case for some reason
import { PageLoader } from "./page-loader";
import { Film } from "lucide-react";
import { ThemeToggle, useThemeSync } from "@/features/theme-toggle";

const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
  `rounded-xl px-3 py-2 text-xs font-medium transition-colors sm:text-sm ${
    isActive
      ? "bg-brand-soft text-brand"
      : "text-secondary hover:bg-surface hover:text-primary"
  }`;

export const AppLayout = () => {
  useThemeSync();
  return (
    <div className="bg-canvas text-primary flex min-h-dvh flex-col transition-colors duration-200">
      <header className="bg-header-glass border-border-subtle sticky top-0 z-40 h-16 w-full border-b backdrop-blur-md">
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
          <Link to="/movies" className="flex shrink-0 items-center gap-2.5" aria-label="Movie Explorer home">
            <Film size={24} className="text-brand" />
            <span className="hidden text-lg font-bold tracking-tight md:inline">
              Movie Explorer
            </span>
          </Link>
          <nav
            className="flex min-w-0 items-center justify-center gap-0.5 sm:gap-2"
            aria-label="Main navigation"
          >
            <NavLink to="/movies" className={({ isActive }) => navLinkClassName({ isActive }).replace("px-3", "px-2 sm:px-3")}>
              Movies
            </NavLink>
            <NavLink to="/collections" className={({ isActive }) => navLinkClassName({ isActive }).replace("px-3", "px-2 sm:px-3")}>
              Collections
            </NavLink>
            <NavLink to="/watchlist" className={({ isActive }) => navLinkClassName({ isActive }).replace("px-3", "px-2 sm:px-3")}>
              Watchlist
            </NavLink>
          </nav>
          <div className="flex shrink-0 items-center">
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-5 sm:px-6 sm:py-8">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
};
