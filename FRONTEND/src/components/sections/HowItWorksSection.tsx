
import {
  ArrowRight,
  Link2,
  WandSparkles,
  MousePointerClick,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Link2,
    title: "Paste your long URL",
    description:
      "Start with any valid URL you want to shorten. Simply paste it into QURIO.",
  },
  {
    number: "02",
    icon: WandSparkles,
    title: "Create your short link",
    description:
      "Generate a clean short URL or customise it with your own memorable alias.",
  },
  {
    number: "03",
    icon: MousePointerClick,
    title: "Share and track",
    description:
      "Share your link anywhere and monitor its clicks through your dashboard.",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-ivory px-6 py-24 transition-colors duration-300 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[3px] text-stone-500">
            Simple by design
          </p>

          <h2 className="mt-5 font-display text-4xl font-semibold tracking-[-1.8px] text-ink sm:text-5xl">
            Three steps. That's it.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[var(--qurio-muted)]">
            From a long URL to an insightful short link.
            Everything happens in just a few simple steps.
          </p>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--qurio-border)] bg-paper text-ink transition-colors duration-300">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <span className="font-display text-4xl font-semibold tracking-tight text-stone-500">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-8 font-display text-xl font-bold text-ink">
                  {step.title}
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-[var(--qurio-muted)]">
                  {step.description}
                </p>

                {index !== 2 && (
                  <div className="absolute -right-7 top-5 hidden text-stone-500 lg:block">
                    <ArrowRight size={22} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
