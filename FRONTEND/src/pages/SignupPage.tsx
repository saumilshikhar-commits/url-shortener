
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
} from "lucide-react";

import QurioLogo from "../components/ui/QurioLogo";
import { registerUser } from "../services/authService";
import { useTheme } from "../features/theme/ThemeContext";

export default function SignupPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      navigate("/login", {
        state: { message: "Account created successfully! Please sign in." },
      });
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
            "Unable to create your account. Please try again."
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
            START WITH QURIO
          </p>

          <h1 className="mt-7 font-display text-5xl font-semibold leading-tight tracking-[-2px]">
            Better links.
            <br />
            Better insights.
            <br />
            <span className="text-stone-400">Better control.</span>
          </h1>

          <p className="mt-7 max-w-md text-sm leading-8 text-neutral-400">
            Create your account and bring all your links
            together in one simple, organised workspace.
          </p>
        </div>

        <p className="text-xs text-neutral-500">
          © {new Date().getFullYear()} QURIO
        </p>
      </section>

      {/* Signup form */}
      <section className="flex flex-1 items-center justify-center px-6 py-20 sm:px-12">
        <div className="w-full max-w-[420px]">

          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-2 text-sm text-[var(--qurio-muted)] transition hover:text-ink lg:hidden"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <div className="mb-10 lg:hidden">
            <QurioLogo />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[2.5px] text-stone-500">
            Get started
          </p>

          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-1.5px] text-ink">
            Create your account.
          </h2>

          <p className="mt-4 text-sm leading-7 text-[var(--qurio-muted)]">
            Set up your QURIO workspace in a few steps.
          </p>

          <form onSubmit={handleSignup} className="mt-9 space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-ink"
              >
                Full name
              </label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                autoComplete="name"
                required
                disabled={loading}
                className="w-full rounded-xl border border-[var(--qurio-border)] bg-paper px-4 py-4 text-sm text-ink outline-none transition placeholder:text-[var(--qurio-muted)] focus:border-stone-500 disabled:opacity-60"
              />
            </div>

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
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-ink"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                autoComplete="new-password"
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
              {loading ? "Creating account..." : "Create account"}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-[var(--qurio-muted)]">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-ink hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
