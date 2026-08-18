import { Eye, Target, Check } from "./ui/icons";
import { site } from "../config/site";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const missions = [
  "Provide quality engineering services.",
  "Prioritize workplace safety.",
  "Deliver effective and efficient solutions.",
  "Maintain client satisfaction.",
  "Develop the competence of professional personnel.",
  "Apply good engineering standards and practices.",
];

export function AboutUs() {
  return (
    <section id="about" className="bg-slate-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Us"
          title={`About ${site.name}`}
          description={`${site.name} is a provider of electrical and mechanical engineering services focused on quality workmanship, workplace safety, reliability, and customer satisfaction.`}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col rounded-sm border border-slate-200 bg-white p-8 shadow-sm">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-navy-900 text-accent-400">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-navy-900">
                Our Vision
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                To become a trusted electrical and mechanical services company
                that delivers quality engineering solutions.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col rounded-sm border border-slate-200 bg-white p-8 shadow-sm">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-accent-500 text-white">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-navy-900">
                Our Mission
              </h3>
              <ul className="mt-4 space-y-2.5">
                {missions.map((mission) => (
                  <li key={mission} className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent-500"
                      aria-hidden="true"
                    />
                    <span className="text-slate-600">{mission}</span>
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
