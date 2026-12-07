
import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
} from "lucide-react";

import QurioLogo from "../components/ui/QurioLogo";
import { useAuth } from "../features/auth/AuthContext";
import { useTheme } from "../features/theme/ThemeContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const successMessage = location.state?.message as string | undefined;

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      await login(email.trim(), password);

      navigate("/dashboard", { replace: true });
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
            "Invalid email or password. Please try again."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen bg-ivory text-ink transition-colors duration-300">

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        className="absolute right-6 top-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--qurio-border)] bg-paper text-ink transition hover:bg-sand sm:right-8 sm:top-8"
      >
        {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
      </button>

      {/* Left visual panel */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-[#171717] p-12 text-white lg:flex">
        <Link to="/">
          <QurioLogo className="text-white [&_span]:!text-white" />
        </Link>

        <div className="relative z-10 max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-[3px] text-stone-400">
            EVERY LINK HAS A PURPOSE
          </p>

          <h1 className="mt-7 font-display text-5xl font-semibold leading-tight tracking-[-2px]">
            Your links.
            <br />
            Your control.
            <br />
            <span className="text-stone-400">One place.</span>
          </h1>

          <p className="mt-7 max-w-md text-sm leading-8 text-neutral-400">
            Sign in to manage your links, understand your
            audience and make every click count.
          </p>
        </div>

        <p className="text-xs text-neutral-500">
          © {new Date().getFullYear()} QURIO
        </p>
      </section>

      {/* Login form */}
      <section className="flex flex-1 items-center justify-center px-6 py-20 sm:px-12">
        <div className="w-full max-w-[420px]">

          <Link
            to="/"
            className="mb-12 inline-flex items-center gap-2 text-sm text-[var(--qurio-muted)] transition hover:text-ink lg:hidden"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <div className="mb-10 lg:hidden">
            <QurioLogo />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[2.5px] text-stone-500">
            Welcome back
          </p>

          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-1.5px] text-ink">
            Sign in to QURIO.
          </h2>

          <p className="mt-4 text-sm leading-7 text-[var(--qurio-muted)]">
            Enter your details to access your workspace.
          </p>

          {successMessage && (
            <p className="mt-5 rounded-lg border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-600 dark:text-green-400">
              {successMessage}
            </p>
          )}

          <form onSubmit={handleLogin} className="mt-10 space-y-6">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-ink"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                disabled={loading}
                className="w-full rounded-xl border border-[var(--qurio-border)] bg-paper px-4 py-4 text-sm text-ink outline-none transition placeholder:text-[var(--qurio-muted)] focus:border-stone-500 disabled:opacity-60"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-ink"
                >
                  Password
                </label>
              </div>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                disabled={loading}
                className="w-full rounded-xl border border-[var(--qurio-border)] bg-paper px-4 py-4 text-sm text-ink outline-none transition placeholder:text-[var(--qurio-muted)] focus:border-stone-500 disabled:opacity-60"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-ink py-4 text-sm font-semibold text-ivory transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-[var(--qurio-muted)]">
            Don't have an account?{" "}
            <Link to="/signup" className="font-semibold text-ink hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
