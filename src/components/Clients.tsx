import { Reveal } from "./ui/Reveal";

const placeholders = Array.from({ length: 6 }, (_, i) => i);

export function Clients() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
            Trusted by Our Clients &amp; Partners
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Working alongside clients across manufacturing, commercial, and
            industrial sectors.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {placeholders.map((i) => (
              <div
                key={i}
                className="flex h-20 items-center justify-center rounded-sm border border-slate-200 bg-slate-50 px-4 grayscale transition-all duration-300 hover:grayscale-0"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                  [CLIENT LOGO]
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
