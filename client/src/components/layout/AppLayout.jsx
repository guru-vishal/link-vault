import { useState } from "react";
import {
  LayoutDashboard,
  Bookmark,
  Folder,
  Tags,
  LogOut,
  Menu,
  X,
  Vault,
} from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const navigation = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Bookmarks", path: "/bookmarks", icon: Bookmark },
  { name: "Collections", path: "/collections", icon: Folder },
  { name: "Tags", path: "/tags", icon: Tags },
];

const AppLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logout();
      navigate("/login", { replace: true });
    } finally {
      setLoggingOut(false);
    }
  };

  const sidebar = (
    <div className="flex h-full flex-col bg-slate-900 text-white">
      <div className="flex items-center justify-between border-b border-slate-700 p-6">
        <div className="flex items-center gap-2">
          <Vault size={25} className="text-indigo-400" />
          <span className="text-xl font-bold">LinkVault</span>
        </div>

        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden"
          aria-label="Close navigation"
        >
          <X size={22} />
        </button>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {navigation.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Icon size={19} />
            {name}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-700 p-4">
        <p className="truncate text-sm font-semibold">
          {user?.name || "LinkVault User"}
        </p>
        <p className="mb-4 truncate text-xs text-slate-400">
          {user?.email}
        </p>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-50"
        >
          <LogOut size={18} />
          {loggingOut ? "Signing out..." : "Logout"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        {sidebar}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation overlay"
          />

          <aside className="relative h-full w-64">
            {sidebar}
          </aside>
        </div>
      )}

      <div className="lg:ml-64">
        <header className="sticky top-0 z-20 flex items-center gap-4 border-b bg-white px-5 py-4 lg:hidden">
          <button onClick={() => setMobileOpen(true)} aria-label="Open navigation">
            <Menu size={23} />
          </button>
          <span className="font-bold text-indigo-600">LinkVault</span>
        </header>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;