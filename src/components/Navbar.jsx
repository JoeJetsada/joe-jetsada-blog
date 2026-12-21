import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User, KeyRound, LayoutDashboard, LogOut,
  Bell, ChevronDown, Check,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

// ─── Mock notifications ───────────────────────────────────────────────────────
const INITIAL_NOTIFICATIONS = [
  { id: 1, text: "Someone liked your post on Monstera Albo", time: "2 min ago", read: false },
  { id: 2, text: "New comment: \"Where did you get this?\"", time: "1 hour ago", read: false },
  { id: 3, text: "Your article was featured this week", time: "Yesterday", read: false },
  { id: 4, text: "Welcome to Jn. blog!", time: "15 Jan 2024", read: true },
];

// ─── Hook: close on outside click ────────────────────────────────────────────
function useClickOutside(ref, onClose) {
  useEffect(() => {
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [ref, onClose]);
}

// ─── NotificationBell ─────────────────────────────────────────────────────────
function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));

  const unreadCount = notifications.filter((n) => !n.read).length;

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function markRead(id) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Notifications"
        className="relative flex size-9 items-center justify-center rounded-full text-red-400 transition-colors hover:bg-green-300/50"
      >
        <Bell className="size-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-red-400 text-[10px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-green-200 z-50">
          <div className="flex items-center justify-between border-b border-green-100 px-4 py-3">
            <span className="text-sm font-semibold text-red-400">Notifications</span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="flex items-center gap-1 text-xs font-medium text-accent-100 hover:underline"
              >
                <Check className="size-3" /> Mark all as read
              </button>
            )}
          </div>

          <ul className="max-h-72 overflow-y-auto">
            {notifications.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => markRead(n.id)}
                  className={`flex w-full gap-3 px-4 py-3 text-left transition-colors hover:bg-green-50 ${
                    !n.read ? "bg-green-50/60" : ""
                  }`}
                >
                  <span
                    className={`mt-1.5 size-2 shrink-0 rounded-full ${
                      n.read ? "bg-transparent" : "bg-accent-100"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm leading-snug ${n.read ? "text-red-300" : "font-medium text-red-400"}`}>
                      {n.text}
                    </p>
                    <p className="mt-0.5 text-xs text-red-300">{n.time}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>

          {notifications.every((n) => n.read) && (
            <p className="px-4 py-6 text-center text-sm text-red-300">
              You're all caught up!
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ─── UserMenu ────────────────────────────────────────────────────────────────
function UserMenu({ currentUser, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));

  const menuItems = [
    { to: "/member/profile", label: "Profile", icon: User },
    { to: "/member/reset-password", label: "Reset Password", icon: KeyRound },
    { to: "/admin", label: "Admin Panel", icon: LayoutDashboard },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full px-2 py-1 transition-colors hover:bg-green-300/50"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <div className="flex size-8 items-center justify-center rounded-full bg-accent-100 text-sm font-semibold text-text-200">
          {currentUser.name.charAt(0).toUpperCase()}
        </div>
        <span className="text-sm font-medium text-red-400">{currentUser.name}</span>
        <ChevronDown className={`size-4 text-red-300 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 w-52 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-green-200 z-50"
        >
          {/* User info header */}
          <div className="border-b border-green-100 px-4 py-3">
            <p className="text-sm font-semibold text-red-400">{currentUser.name}</p>
            <p className="text-xs text-red-300 truncate">{currentUser.email}</p>
          </div>

          {/* Menu items */}
          <div className="py-1">
            {menuItems.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-300 transition-colors hover:bg-green-50 hover:text-red-400"
              >
                <Icon className="size-4 shrink-0" />
                {label}
              </Link>
            ))}
          </div>

          {/* Logout */}
          <div className="border-t border-green-100 py-1">
            <button
              type="button"
              role="menuitem"
              onClick={() => { setOpen(false); onLogout(); }}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-300 transition-colors hover:bg-red-50 hover:text-red-400"
            >
              <LogOut className="size-4 shrink-0" />
              Log out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── NavigationBar ───────────────────────────────────────────────────────────
export default function NavigationBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setMobileOpen(false);
    navigate("/");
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

        {/* Desktop */}
        <div className="hidden items-center gap-2 md:flex">
          {currentUser ? (
            <>
              <NotificationBell />
              <UserMenu currentUser={currentUser} onLogout={handleLogout} />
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
        <div className="flex items-center gap-2 md:hidden">
          {currentUser && <NotificationBell />}
          <button
            type="button"
            className="p-1 text-red-400"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="flex flex-col gap-1 border-t border-green-300/50 bg-bg-100 px-4 py-3 md:hidden">
          {currentUser ? (
            <>
              {/* User info */}
              <div className="flex items-center gap-3 px-2 py-2 mb-1">
                <div className="flex size-9 items-center justify-center rounded-full bg-accent-100 text-sm font-semibold text-text-200">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-red-400">{currentUser.name}</p>
                  <p className="text-xs text-red-300">{currentUser.email}</p>
                </div>
              </div>

              <div className="border-t border-green-200 pt-1">
                {[
                  { to: "/member/profile", label: "Profile", icon: User },
                  { to: "/member/reset-password", label: "Reset Password", icon: KeyRound },
                  { to: "/admin", label: "Admin Panel", icon: LayoutDashboard },
                ].map(({ to, label, icon: Icon }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-300 transition-colors hover:bg-green-200/60 hover:text-red-400"
                  >
                    <Icon className="size-4 shrink-0" />
                    {label}
                  </Link>
                ))}
              </div>

              <div className="border-t border-green-200 pt-1 mt-1">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-300 transition-colors hover:bg-red-100/60 hover:text-red-400"
                >
                  <LogOut className="size-4 shrink-0" />
                  Log out
                </button>
              </div>
            </>
          ) : (
            <>
              <Button
                variant="accent-outline"
                className="rounded-full py-2.5 h-auto w-full"
                render={<Link to="/login" onClick={() => setMobileOpen(false)} />}
              >
                Log in
              </Button>
              <Button
                variant="accent"
                className="rounded-full py-2.5 h-auto w-full"
                render={<Link to="/signup" onClick={() => setMobileOpen(false)} />}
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
