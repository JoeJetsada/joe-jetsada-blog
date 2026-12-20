import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-8xl font-bold text-red-400">404</h1>
      <p className="text-lg text-red-300">Oops! Page not found.</p>
      <Link
        to="/"
        className="rounded-lg bg-green-200 px-6 py-2 font-medium text-red-400 transition-colors hover:bg-green-300"
      >
        ← Go home
      </Link>
    </div>
  );
}
