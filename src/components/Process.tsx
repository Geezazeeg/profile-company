import { processSteps } from "../config/site";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Process() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 sm:py-28">
      <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="How We Work"
          title="Our Work Process"
          description="A clear, disciplined process — from first consultation to final handover."
        />

        <ol className="mt-16 space-y-0">
          {processSteps.map((step, i) => (
            <Reveal key={step.number} delay={i * 60}>
              <li className="relative flex gap-6 pb-12 last:pb-0 sm:gap-8">
                {i < processSteps.length - 1 && (
                  <span
                    className="absolute left-[26px] top-14 h-[calc(100%-3.5rem)] w-px bg-white/15 sm:left-[30px]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-sm bg-accent-500 font-mono text-sm font-semibold text-white shadow-lg shadow-accent-500/20 sm:h-[60px] sm:w-[60px] sm:text-base">
                  {step.number}
                </span>
                <div className="pt-1">
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
