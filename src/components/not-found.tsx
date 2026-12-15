import { Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export function NotFound() {
  return (
    <Shell page="home">
      <meta name="robots" content="noindex" />
      <title>Page not found | Zigh Rountree-Custer</title>
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 max-w-xl text-muted">That path is not on this site.</p>
      <Link className="btn mt-6" to="/">
        Go home
      </Link>
    </Shell>
  );
}
