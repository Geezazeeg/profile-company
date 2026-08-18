import { ArrowRight, Phone } from "./ui/icons";
import { ButtonLink } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { asset } from "../lib/asset";

export function CTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={asset("img/cta.jpg")}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-950/85" />
        <div className="bg-grid-light absolute inset-0 opacity-30" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-28 lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Need Reliable Electrical &amp; Mechanical Services?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">
            Let&apos;s discuss your project requirements with our technical
            team.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href="#contact" size="lg">
              Request a Consultation
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost" size="lg">
              <Phone className="h-5 w-5" aria-hidden="true" />
              Contact Us
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
