import { ArrowRight, CheckCircle2 } from "./ui/icons";
import { ButtonLink } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { asset } from "../lib/asset";

const points = [
  "System reliability & performance",
  "Safety-first engineering practices",
  "Quality workmanship & efficiency",
];

export function CompanyIntro() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-sm border-2 border-accent-500/60" />
              <img
                src={asset("img/about.jpg")}
                alt="Engineer inspecting industrial equipment on site"
                loading="lazy"
                className="relative aspect-[4/5] w-full rounded-sm object-cover shadow-xl"
              />
              <div className="absolute -bottom-6 -right-4 hidden rounded-sm bg-navy-900 px-6 py-5 shadow-lg sm:block">
                <p className="font-display text-3xl font-bold text-accent-400">
                  [XX]+
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-300">
                  Years Experience
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent-600">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              Who We Are
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Engineering Excellence You Can Rely On
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              We provide professional electrical and mechanical solutions that
              help our clients maintain the reliability, safety, efficiency,
              and performance of their systems — across industrial,
              commercial, infrastructure, and facility management environments.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              From installation and preventive maintenance to inspection and
              technical support, our team focuses on delivering dependable
              engineering workmanship backed by safe, well-planned execution.
            </p>

            <ul className="mt-7 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent-500"
                    aria-hidden="true"
                  />
                  <span className="font-medium text-navy-800">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <ButtonLink href="#about">
                Learn More About Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
