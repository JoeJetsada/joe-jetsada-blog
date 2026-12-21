import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { User, KeyRound, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const MOCK_USER = {
  name: "Joe Jetsada",
  email: "jetsada@gmail.com",
};

const navItems = [
  { to: "/member/profile", label: "Profile", icon: User },
  { to: "/member/reset-password", label: "Reset Password", icon: KeyRound },
];

export default function MemberLayout() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const user = currentUser ?? MOCK_USER;

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:gap-8">
        {/* Sidebar */}
        <aside className="w-full shrink-0 md:w-56">
          <div className="rounded-2xl bg-white/80 backdrop-blur-md p-5 shadow-sm">
            {/* Avatar */}
            <div className="mb-5 flex flex-col items-center gap-2 border-b border-green-200 pb-5">
              <div className="flex size-16 items-center justify-center rounded-full bg-accent-100 text-2xl font-bold text-white">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <p className="text-sm font-semibold text-red-400 text-center leading-tight">
                {user.name}
              </p>
              <p className="text-xs text-red-300 text-center truncate w-full">
                {user.email}
              </p>
            </div>

            {/* Nav items */}
            <nav className="flex flex-col gap-1">
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-accent-100 text-white"
                        : "text-red-300 hover:bg-green-200/60 hover:text-red-400"
                    }`
                  }
                >
                  <Icon className="size-4 shrink-0" />
                  {label}
                </NavLink>
              ))}

              <button
                type="button"
                onClick={handleLogout}
                className="mt-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-300 transition-colors hover:bg-red-400/10 hover:text-red-400"
              >
                <LogOut className="size-4 shrink-0" />
                Log out
              </button>
            </nav>
          </div>
        </aside>

        {/* Page content */}
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
