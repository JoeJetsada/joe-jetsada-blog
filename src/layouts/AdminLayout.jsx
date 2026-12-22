import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { FileText, Tag, User, Bell, KeyRound, LogOut, ChevronRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const MOCK_ADMIN = { name: "Joe Jetsada", email: "jetsada@gmail.com" };

const navItems = [
  { to: "/admin/articles", label: "Article Management", icon: FileText },
  { to: "/admin/categories", label: "Category Management", icon: Tag },
  { to: "/admin/profile", label: "Profile", icon: User },
  { to: "/admin/notifications", label: "Notifications", icon: Bell },
  { to: "/admin/reset-password", label: "Reset Password", icon: KeyRound },
];

export default function AdminLayout() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const admin = currentUser ?? MOCK_ADMIN;

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-1 text-xs text-red-300">
        <span>Admin</span>
        <ChevronRight className="size-3" />
        <span className="font-medium text-red-400">Panel</span>
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:gap-6">
        {/* Sidebar */}
        <aside className="w-full shrink-0 md:w-60">
          <div className="rounded-2xl bg-white/80 backdrop-blur-md shadow-sm overflow-hidden">
            {/* Admin info */}
            <div className="bg-accent-100/10 px-5 py-4 border-b border-green-200">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-100 text-lg font-bold text-white">
                  {admin.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-red-400 truncate">{admin.name}</p>
                  <p className="text-xs text-red-300 truncate">{admin.email}</p>
                </div>
              </div>
            </div>

            {/* Nav */}
            <nav className="p-3 flex flex-col gap-0.5">
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-accent-100 text-white"
                        : "text-red-300 hover:bg-green-100 hover:text-red-400"
                    }`
                  }
                >
                  <Icon className="size-4 shrink-0" />
                  {label}
                </NavLink>
              ))}

              <div className="mt-2 border-t border-green-100 pt-2">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-300 transition-colors hover:bg-red-50 hover:text-red-400"
                >
                  <LogOut className="size-4 shrink-0" />
                  Log out
                </button>
              </div>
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
