import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { logout, getCurrentUser } from "../utils/auth";
import { useTheme } from "../context/ThemeContext";

function DashboardLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const currentUser = getCurrentUser();

  const { darkMode, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [userName, setUserName] = useState(
    currentUser?.name || "User"
  );

  // =========================
  // USER NAME
  // =========================

  useEffect(() => {
    setUserName(currentUser?.name || "User");
  }, [currentUser?.name]);

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {
    logout();

    navigate("/login", {
      replace: true,
    });
  };

  // =========================
  // MAIN MENU
  // =========================

  const menuItems = [
    {
      path: "/dashboard",
      label: "Dashboard",
    },
    {
      path: "/expenses",
      label: "Expenses",
    },
    {
      path: "/budgets",
      label: "Budgets",
    },
    {
      path: "/analytics",
      label: "Analytics",
    },
    {
      path: "/ai-insights",
      label: "Spending Insights",
    },
  ];

  // =========================
  // ACCOUNT MENU
  // =========================

  const accountItems = [
    {
      path: "/settings",
      label: "Settings",
    },
    {
      path: "/developer",
      label: "About Developer",
    },
  ];

  // =========================
  // ACTIVE ROUTE
  // =========================

  const isActive = (path) => {
    return location.pathname === path;
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-[#07111f] text-white"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* =========================
          HEADER
      ========================= */}

      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 border-b backdrop-blur-xl ${
          darkMode
            ? "bg-[#07111f]/90 border-slate-800"
            : "bg-white/90 border-slate-200"
        }`}
      >
        <div className="h-full px-4 md:px-6 flex items-center justify-between">

          {/* BRAND */}

          <Link
            to="/dashboard"
            className="flex items-center"
          >
            <div>
              <h1 className="text-lg font-bold leading-none">
                Smart
                <span className="text-emerald-500">
                  Spend
                </span>
              </h1>

              <p
                className={`text-[10px] uppercase tracking-[0.18em] mt-1 ${
                  darkMode
                    ? "text-slate-500"
                    : "text-slate-400"
                }`}
              >
                Personal Finance
              </p>
            </div>
          </Link>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            className={`md:hidden mr-auto ml-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-semibold ${
              darkMode
                ? "border-slate-700 bg-slate-900 text-slate-100"
                : "border-slate-200 bg-slate-50 text-slate-700"
            }`}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? "Close" : "Menu"}
          </button>

          {/* RIGHT SIDE */}

          <div className="flex items-center gap-2 sm:gap-3">

            {/* THEME */}

            <button
              type="button"
              onClick={toggleTheme}
              className={`min-w-[76px] h-10 px-3 rounded-xl border flex items-center justify-center text-xs font-semibold transition ${
                darkMode
                  ? "bg-slate-900 border-slate-700 hover:border-emerald-500"
                  : "bg-slate-100 border-slate-200 hover:border-emerald-500"
              }`}
              title={
                darkMode
                  ? "Switch to Light Mode"
                  : "Switch to Dark Mode"
              }
            >
              {darkMode ? "Light" : "Dark"}
            </button>
            {/* USER */}

            <div className="flex items-center gap-3">

              <div className="hidden md:block text-right">

                <p className="text-sm font-semibold">
                  {userName}
                </p>

                <p
                  className={`text-xs ${
                    darkMode
                      ? "text-slate-500"
                      : "text-slate-400"
                  }`}
                >
                  Personal Account
                </p>

              </div>

              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-slate-950 flex items-center justify-center font-bold">
                {userName?.charAt(0)?.toUpperCase() || "U"}
              </div>

            </div>

          </div>
        </div>
      </header>

      {/* MOBILE NAVIGATION */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <button
            type="button"
            aria-label="Close navigation menu overlay"
            className="fixed inset-0 top-16 z-40 bg-slate-950/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className={`fixed left-0 right-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b p-4 shadow-xl ${
              darkMode
                ? "border-slate-800 bg-[#091525] text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <p className={`mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${darkMode ? "text-slate-500" : "text-slate-400"}`}>Main Menu</p>
            <div className="grid grid-cols-2 gap-2">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-3 py-3 text-sm font-medium transition ${
                    isActive(item.path)
                      ? "bg-emerald-500 text-slate-950"
                      : darkMode
                      ? "bg-slate-800/70 text-slate-200 hover:bg-slate-800"
                      : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className={`my-4 border-t ${darkMode ? "border-slate-800" : "border-slate-200"}`} />
            <p className={`mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${darkMode ? "text-slate-500" : "text-slate-400"}`}>Account</p>
            <div className="grid grid-cols-2 gap-2">
              {accountItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-3 py-3 text-sm font-medium transition ${
                    isActive(item.path)
                      ? "bg-emerald-500/15 text-emerald-600"
                      : darkMode
                      ? "bg-slate-800/70 text-slate-200 hover:bg-slate-800"
                      : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl bg-red-500/10 px-3 py-3 text-left text-sm font-medium text-red-500"
              >
                Logout
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* =========================
          SIDEBAR
      ========================= */}

      <aside
        className={`fixed top-16 left-0 bottom-0 z-40 hidden md:flex w-64 flex-col border-r ${
          darkMode
            ? "bg-[#091525] border-slate-800"
            : "bg-white border-slate-200"
        }`}
      >

        <div className="flex-1 overflow-y-auto p-4">

          {/* MAIN MENU */}

          <p
            className={`px-3 mb-3 text-[11px] uppercase tracking-[0.16em] font-semibold ${
              darkMode
                ? "text-slate-600"
                : "text-slate-400"
            }`}
          >
            Main Menu
          </p>

          <nav className="space-y-1">

            {menuItems.map((item) => {
              const active = isActive(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group flex items-center px-3 py-3 rounded-xl transition-all ${
                    active
                      ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/10"
                      : darkMode
                      ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span className="font-medium text-sm">
                    {item.label}
                  </span>

                  {active && (
                    <span className="ml-auto text-xs">
                      ●
                    </span>
                  )}
                </Link>
              );
            })}

          </nav>

          {/* DIVIDER */}

          <div
            className={`my-6 border-t ${
              darkMode
                ? "border-slate-800"
                : "border-slate-200"
            }`}
          />

          {/* ACCOUNT */}

          <p
            className={`px-3 mb-3 text-[11px] uppercase tracking-[0.16em] font-semibold ${
              darkMode
                ? "text-slate-600"
                : "text-slate-400"
            }`}
          >
            Account
          </p>

          <nav className="space-y-1">

            {accountItems.map((item) => {
              const active = isActive(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-3 py-3 rounded-xl transition ${
                    active
                      ? "bg-emerald-500/10 text-emerald-500"
                      : darkMode
                      ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <span className="font-medium text-sm">
                    {item.label}
                  </span>
                </Link>
              );
            })}

            {/* LOGOUT */}

            <button
              type="button"
              onClick={handleLogout}
              className={`w-full flex items-center px-3 py-3 rounded-xl transition text-left text-sm font-medium ${
                darkMode
                  ? "text-red-400 hover:bg-red-500/10"
                  : "text-red-500 hover:bg-red-50"
              }`}
            >
              Logout
            </button>

          </nav>

        </div>

      </aside>

      {/* =========================
          MAIN CONTENT
      ========================= */}

      <main className="pt-16 md:pl-64">

        <div className="min-h-[calc(100vh-4rem)]">
          {children}
        </div>

      </main>

    </div>
  );
}

export default DashboardLayout;