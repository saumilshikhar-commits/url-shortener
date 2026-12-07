
import { useNavigate } from "react-router-dom";
import {
  LogOut,
  Link2,
  MousePointerClick,
  BarChart3,
  Sun,
  Moon,
} from "lucide-react";

import { useAuth } from "../features/auth/AuthContext";
import { useTheme } from "../features/theme/ThemeContext";
import QurioLogo from "../components/ui/QurioLogo";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <main className="min-h-screen bg-ivory text-ink transition-colors duration-300">

      {/* Navigation */}
      <header className="border-b border-white/10 bg-[var(--qurio-nav)] text-[#F7F5F0] transition-colors duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

          {/* Brand */}
          <QurioLogo className="text-[#F7F5F0] [&_span]:!text-[#F7F5F0]" />

          <div className="flex items-center gap-3 sm:gap-5">

            {/* User email */}
            <span className="hidden text-sm text-[#D6D3D1] sm:block">
              {user?.email}
            </span>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-[#F7F5F0] transition hover:bg-white/10"
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-medium text-[#F7F5F0] transition hover:bg-white/10"
            >
              <LogOut size={16} />
              Logout
            </button>

          </div>
        </div>
      </header>

      {/* Dashboard content */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">

        <div>
          <p className="text-xs font-semibold uppercase tracking-[2.5px] text-stone-500">
            YOUR WORKSPACE
          </p>

          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Welcome back, {user?.name?.split(" ")[0] || "there"}.
          </h1>

          <p className="mt-4 text-sm leading-7 text-neutral-500">
            Manage your links, track engagement and make every click count.
          </p>
        </div>

        {/* Overview cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-[var(--qurio-border)] bg-paper p-7">
            <div className="flex items-center justify-between">
              <p className="text-sm text-neutral-500">Total links</p>
              <Link2 size={20} className="text-stone-500" />
            </div>
            <h2 className="mt-6 font-display text-4xl font-semibold">—</h2>
            <p className="mt-2 text-xs text-neutral-400">
              Your shortened URLs
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--qurio-border)] bg-paper p-7">
            <div className="flex items-center justify-between">
              <p className="text-sm text-neutral-500">Total clicks</p>
              <MousePointerClick size={20} className="text-stone-500" />
            </div>
            <h2 className="mt-6 font-display text-4xl font-semibold">—</h2>
            <p className="mt-2 text-xs text-neutral-400">
              Engagement across your links
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--qurio-border)] bg-paper p-7">
            <div className="flex items-center justify-between">
              <p className="text-sm text-neutral-500">Analytics</p>
              <BarChart3 size={20} className="text-stone-500" />
            </div>
            <h2 className="mt-6 font-display text-4xl font-semibold">Insights</h2>
            <p className="mt-2 text-xs text-neutral-400">
              Understand your audience
            </p>
          </div>

        </div>

        {/* Empty state */}
        <div className="mt-8 rounded-2xl border border-[var(--qurio-border)] bg-paper px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sand">
            <Link2 size={24} />
          </div>

          <h2 className="mt-6 font-display text-2xl font-semibold">
            Your links will live here.
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-neutral-500">
            Once you create your first short link, you will be able to manage
            it and track its performance from this workspace.
          </p>
        </div>

      </section>
    </main>
  );
}
