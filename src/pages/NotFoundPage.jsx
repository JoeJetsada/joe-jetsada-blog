import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-8xl font-bold text-red-400">404</h1>
      <p className="text-lg text-red-300">Oops! Page not found.</p>
      <Button
        variant="accent"
        size="lg"
        className="px-6"
        render={<Link to="/" />}
      >
        ← Go home
      </Button>
    </div>
  );
}
