
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import QurioLogo from "../ui/QurioLogo";

export default function Footer() {
  return (
    <footer
      id="about"
      className="border-t border-[var(--qurio-border)] bg-ivory px-6 py-12 transition-colors duration-300 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-12 md:grid-cols-2">
          {/* Brand */}
          <div>
            <Link to="/" aria-label="QURIO Home">
              <QurioLogo />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--qurio-muted)]">
              A simpler way to shorten, manage and understand
              your links. Because every link has a purpose.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:justify-items-end">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[2px] text-ink">
                Explore
              </h3>

              <div className="mt-5 flex flex-col gap-4">
                <a
                  href="#features"
                  className="text-sm text-[var(--qurio-muted)] transition hover:text-ink"
                >
                  Features
                </a>
                <a
                  href="#how-it-works"
                  className="text-sm text-[var(--qurio-muted)] transition hover:text-ink"
                >
                  How it works
                </a>
                <a
                  href="#about"
                  className="text-sm text-[var(--qurio-muted)] transition hover:text-ink"
                >
                  About
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[2px] text-ink">
                Account
              </h3>

              <div className="mt-5 flex flex-col gap-4">
                <Link
                  to="/login"
                  className="text-sm text-[var(--qurio-muted)] transition hover:text-ink"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="text-sm text-[var(--qurio-muted)] transition hover:text-ink"
                >
                  Create account
                </Link>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1 text-sm text-[var(--qurio-muted)] transition hover:text-ink"
                >
                  Dashboard <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--qurio-border)] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--qurio-muted)]">
            © {new Date().getFullYear()} QURIO. All rights reserved.
          </p>

          <p className="text-xs font-medium tracking-[2px] text-stone-500">
            EVERY LINK HAS A PURPOSE.
          </p>
        </div>
      </div>
    </footer>
  );
}
