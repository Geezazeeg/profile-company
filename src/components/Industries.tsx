import { industries } from "../config/site";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Industries() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Sectors"
          title="Industries We Serve"
          description="We support a wide range of sectors with dependable electrical and mechanical engineering services."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map((industry, i) => {
            const Icon = industry.icon;
            return (
              <Reveal key={industry.title} delay={(i % 4) * 70}>
                <div className="group flex h-full flex-col items-center justify-center gap-3 rounded-sm border border-slate-200 bg-slate-50 px-4 py-8 text-center transition-all duration-300 hover:border-accent-500/50 hover:bg-navy-900">
                  <Icon
                    className="h-8 w-8 text-navy-700 transition-colors duration-300 group-hover:text-accent-400"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-navy-900 transition-colors duration-300 group-hover:text-white">
                    {industry.title}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
