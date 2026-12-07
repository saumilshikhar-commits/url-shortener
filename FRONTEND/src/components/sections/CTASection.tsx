
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="bg-paper px-6 py-20 transition-colors duration-300 md:px-12 lg:px-20 lg:py-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="relative overflow-hidden rounded-[32px] bg-[#171717] px-7 py-16 text-center text-[#F7F5F0] sm:px-12 sm:py-20">

          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/[0.07]" />
          <div className="absolute -bottom-48 -left-20 h-96 w-96 rounded-full border border-white/[0.07]" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-stone-400">
              Your links deserve better
            </p>

            <h2 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-[-1.8px] text-white sm:text-5xl">
              Make every link
              <br />
              <span className="text-stone-400">count.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-neutral-400 sm:text-base">
              Start creating meaningful short links,
              managing them effortlessly and understanding
              every click with QURIO.
            </p>

            <Link
              to="/signup"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#F7F5F0] px-7 py-4 text-sm font-semibold text-[#171717] transition hover:bg-[#E8E1D6]"
            >
              Get started with QURIO
              <ArrowUpRight size={17} />
            </Link>

            <p className="mt-5 text-xs text-neutral-500">
              Every link has a purpose.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
