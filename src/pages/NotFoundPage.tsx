import { Link } from "react-router";

export const NotFoundPage = () => {
  return (
    <section className="bg-surface border-border-subtle rounded-card flex flex-col items-center gap-4 border p-10 text-center">
      <p className="text-brand text-sm font-bold tracking-widest uppercase">
        404
      </p>
      <h1 className="text-primary text-3xl font-bold">Page not found</h1>
      <p className="text-secondary">
        The page you are looking for does not exist.
      </p>
      <Link className="text-brand font-semibold" to="/movies">
        Back to movies
      </Link>
    </section>
  );
};

export const Component = NotFoundPage;
