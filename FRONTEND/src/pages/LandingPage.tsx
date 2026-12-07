
import { ArrowRight, Link2, MousePointer2, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";

import FeaturesSection from "../components/sections/FeaturesSection";
import Navbar from "../components/layout/Navbar";
import HowItWorksSection from "../components/sections/HowItWorksSection";
import CTASection from "../components/sections/CTASection";
import Footer from "../components/layout/Footer";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-ivory text-ink transition-colors duration-300">
      <Navbar />

      {/* Hero Section */}
      <section className="mx-auto grid max-w-[1440px] items-center gap-16 px-6 py-20 md:px-12 md:py-28 lg:grid-cols-2 lg:px-20">

        {/* Left Content */}
        <div className="max-w-2xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--qurio-border)] bg-paper/60 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            <span className="text-xs font-semibold tracking-wide text-[var(--qurio-muted)]">
              SIMPLE. SMART. PURPOSEFUL.
            </span>
          </div>

          <h1 className="font-display text-5xl font-semibold leading-[1.12] tracking-[-2.5px] text-ink sm:text-6xl lg:text-[76px]">
            Every link
            <br />
            has a <span className="text-stone-500">purpose.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[var(--qurio-muted)] sm:text-lg">
            Turn long URLs into meaningful short links.
            Create, manage and understand every click
            with one simple platform.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-ivory transition hover:opacity-80"
            >
              Start shortening
              <ArrowRight size={17} />
            </Link>

            <a
              href="#features"
              className="rounded-full border border-[var(--qurio-border)] px-7 py-4 text-sm font-semibold text-ink transition hover:bg-paper"
            >
              Explore features
            </a>
          </div>

          <p className="mt-6 text-xs text-[var(--qurio-muted)]">
            Free to get started · No complicated setup
          </p>
        </div>

        {/* Product Preview */}
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -inset-5 rounded-[40px] bg-sand/50 blur-2xl" />

          <div className="relative rounded-[28px] border border-[var(--qurio-border)] bg-paper p-6 shadow-[0_25px_80px_rgba(0,0,0,0.07)] sm:p-9">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[2px] text-stone-500">
                  Your workspace
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-ink">
                  Link overview
                </h2>
              </div>

              <div className="rounded-xl bg-ivory p-3">
                <Link2 size={22} />
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-[var(--qurio-border)] bg-ivory/60 p-5">
              <p className="text-xs font-medium text-[var(--qurio-muted)]">
                YOUR SHORT LINK
              </p>

              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="truncate text-sm font-semibold text-ink">
                  qurio.link/product-launch
                </span>
                <span className="shrink-0 rounded-lg bg-ink px-3 py-2 text-xs font-medium text-ivory">
                  Copy
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[var(--qurio-border)] p-5">
                <MousePointer2 size={19} className="text-stone-500" />
                <p className="mt-4 text-2xl font-bold text-ink">2,481</p>
                <p className="mt-1 text-xs text-[var(--qurio-muted)]">
                  Total clicks
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--qurio-border)] p-5">
                <BarChart3 size={19} className="text-stone-500" />
                <p className="mt-4 text-2xl font-bold text-ink">128</p>
                <p className="mt-1 text-xs text-[var(--qurio-muted)]">
                  Links created
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-ivory p-4">
              <div className="rounded-xl bg-paper p-2.5">
                <BarChart3 size={19} />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">
                  Understand every click
                </p>
                <p className="mt-1 text-xs text-[var(--qurio-muted)]">
                  Your links, organised in one place.
                </p>
              </div>
            </div>

            <p className="mt-5 text-center text-[10px] tracking-[2px] text-stone-400">
              EVERY LINK HAS A PURPOSE.
            </p>
          </div>
        </div>
      </section>

      <FeaturesSection />
      <HowItWorksSection />
      <CTASection />
      <Footer />
    </main>
  );
}
