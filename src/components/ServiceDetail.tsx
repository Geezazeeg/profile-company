import { Zap, Cog, Check } from "./ui/icons";
import { serviceDetail } from "../config/site";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function ServiceDetail() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 sm:py-28">
      <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="Capabilities"
          title="Electrical & Mechanical Capabilities"
          description="From power distribution to rotating equipment, our team covers a wide range of electrical and mechanical work scopes."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-sm border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-accent-500 text-white">
                  <Zap className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  Electrical
                </h3>
              </div>
              <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {serviceDetail.electrical.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent-400"
                      aria-hidden="true"
                    />
                    <span className="text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full rounded-sm border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-accent-500 text-white">
                  <Cog className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  Mechanical
                </h3>
              </div>
              <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {serviceDetail.mechanical.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent-400"
                      aria-hidden="true"
                    />
                    <span className="text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
