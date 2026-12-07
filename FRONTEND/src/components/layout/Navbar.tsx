
import { Link } from "react-router-dom";
import { ArrowUpRight, Sun, Moon } from "lucide-react";

import QurioLogo from "../ui/QurioLogo";
import { useTheme } from "../../features/theme/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--qurio-border)] bg-ivory/95 backdrop-blur-sm transition-colors duration-300">
      <nav className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-20">

        {/* Brand */}
        <Link to="/" aria-label="QURIO Home">
          <QurioLogo />
        </Link>

        {/* Navigation links */}
        <div className="hidden items-center gap-10 md:flex">
          <a
            href="#features"
            className="text-sm font-medium text-[var(--qurio-muted)] transition hover:text-ink"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            className="text-sm font-medium text-[var(--qurio-muted)] transition hover:text-ink"
          >
            How it works
          </a>

          <a
            href="#about"
            className="text-sm font-medium text-[var(--qurio-muted)] transition hover:text-ink"
          >
            About
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            to="/login"
            className="hidden text-sm font-semibold text-ink transition hover:text-stone-600 sm:block"
          >
            Log in
          </Link>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--qurio-border)] text-ink transition hover:bg-sand"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <Link
            to="/signup"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-ivory transition hover:opacity-80"
          >
            Get started
            <ArrowUpRight size={16} />
          </Link>
        </div>

      </nav>
    </header>
  );
}
