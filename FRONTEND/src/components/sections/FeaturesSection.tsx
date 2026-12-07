
import {
  Link2,
  BarChart3,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: Link2,
    title: "Shorten with purpose",
    description:
      "Transform long, complicated URLs into clean, memorable links that are easy to share.",
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Understand every click",
    description:
      "Track link performance and discover how people interact with your shortened URLs.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Stay in control",
    description:
      "Manage your links, create custom aliases and control their expiration.",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-paper px-6 py-24 transition-colors duration-300 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[3px] text-stone-500">
            What makes QURIO different
          </p>

          <h2 className="mt-5 font-display text-4xl font-semibold tracking-[-1.8px] text-ink sm:text-5xl">
            More than just
            <br />
            shorter links.
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-[var(--qurio-muted)]">
            Everything you need to create, organise and
            understand your links, all in one place.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.number}
                className="group rounded-[24px] border border-[var(--qurio-border)] bg-ivory p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-paper p-3.5 text-ink">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <span className="text-xs font-medium tracking-widest text-stone-500">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-12 font-display text-xl font-bold tracking-tight text-ink">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[var(--qurio-muted)]">
                  {feature.description}
                </p>

                <div className="mt-8 flex items-center justify-end text-stone-500 transition group-hover:text-ink">
                  <ArrowUpRight size={20} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
