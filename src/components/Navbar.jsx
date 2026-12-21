import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

export default function NavigationBar() {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser, logout } = useAuth();

  function handleLogout() {
    logout();
    setIsOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-green-200">
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 md:h-16 md:px-12 lg:px-[72px]">
        <Link
          to="/"
          className="text-2xl font-medium leading-none text-red-400"
          aria-label="hh. home"
        >
          Jn<span className="text-accent-100">.</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-3 md:flex">
          {currentUser ? (
            <>
              <Link to="/member/profile" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <div className="flex size-8 items-center justify-center rounded-full bg-accent-100 text-sm font-semibold text-text-200">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium text-red-400">{currentUser.name}</span>
              </Link>
              <Button
                variant="accent-outline"
                className="rounded-full px-5"
                onClick={handleLogout}
              >
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="accent-outline"
                className="rounded-full px-7"
                render={<Link to="/login" />}
              >
                Log in
              </Button>
              <Button
                variant="accent"
                className="rounded-full px-7"
                render={<Link to="/signup" />}
              >
                Sign up
              </Button>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="p-1 text-red-400 md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="flex flex-col gap-3 border-t border-green-200 bg-bg-100 px-5 py-4 md:hidden">
          {currentUser ? (
            <>
              <Link
                to="/member/profile"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-1 hover:opacity-80 transition-opacity"
              >
                <div className="flex size-8 items-center justify-center rounded-full bg-accent-100 text-sm font-semibold text-text-200">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium text-red-400">{currentUser.name}</span>
              </Link>
              <Button
                variant="accent-outline"
                className="rounded-full py-2.5 h-auto w-full"
                onClick={handleLogout}
              >
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="accent-outline"
                className="rounded-full py-2.5 h-auto w-full"
                render={<Link to="/login" onClick={() => setIsOpen(false)} />}
              >
                Log in
              </Button>
              <Button
                variant="accent"
                className="rounded-full py-2.5 h-auto w-full"
                render={<Link to="/signup" onClick={() => setIsOpen(false)} />}
              >
                Sign up
              </Button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
