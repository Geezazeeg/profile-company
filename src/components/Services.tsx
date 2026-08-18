import { ArrowRight } from "./ui/icons";
import { services } from "../config/site";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Engineering Services"
          description="Comprehensive electrical and mechanical services to keep your systems reliable, safe, and performing at their best."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={(i % 4) * 80}>
                <article className="group relative h-full overflow-hidden rounded-sm border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/50 hover:shadow-xl">
                  <span className="absolute left-0 top-0 h-1 w-0 bg-accent-500 transition-all duration-300 group-hover:w-full" />
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-navy-900 text-accent-400 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Learn more
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
