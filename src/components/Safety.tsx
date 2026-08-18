import { ShieldCheck, HardHat, ClipboardCheck, AlertTriangle, Cog, BadgeCheck } from "./ui/icons";
import { safetyCommitments } from "../config/site";
import { Reveal } from "./ui/Reveal";
import { asset } from "../lib/asset";

const icons = [ShieldCheck, HardHat, ClipboardCheck, AlertTriangle, Cog, BadgeCheck];

export function Safety() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent-600">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              Health &amp; Safety
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Safety Is Our Priority
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Every engineering activity we carry out is performed with a
              strong commitment to safety. Our personnel work with proper
              procedures, correct protective equipment, and clear risk
              awareness at every stage of the job.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {safetyCommitments.map((item, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-sm border border-slate-200 bg-slate-50 px-4 py-3"
                  >
                    <Icon
                      className="h-5 w-5 shrink-0 text-accent-500"
                      aria-hidden="true"
                    />
                    <span className="font-medium text-navy-800">{item}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={100} className="order-1 lg:order-2">
            <div className="relative">
              <img
                src={asset("img/safety.jpg")}
                alt="Technician wearing personal protective equipment in an industrial environment"
                loading="lazy"
                className="relative aspect-[4/3] w-full rounded-sm object-cover shadow-xl"
              />
              <div className="absolute -bottom-6 left-6 flex items-center gap-4 rounded-sm bg-navy-900 px-5 py-4 shadow-lg">
                <ShieldCheck className="h-9 w-9 text-accent-400" aria-hidden="true" />
                <div>
                  <p className="font-display text-base font-bold text-white">
                    Safety-First Culture
                  </p>
                  <p className="text-xs text-slate-300">
                    Proper PPE &amp; safe working procedures
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
