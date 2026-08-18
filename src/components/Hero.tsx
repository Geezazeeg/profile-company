import { ArrowRight, Phone } from "./ui/icons";
import { ButtonLink } from "./ui/Button";
import { asset } from "../lib/asset";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-950"
    >
      {/* Background image + overlays */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={asset("img/hero.jpg")}
          alt=""
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/60" />
        <div className="bg-grid-light absolute inset-0 opacity-40" />
      </div>

      {/* Blueprint corner accents */}
      <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-1/3 lg:block">
        <div className="absolute right-10 top-24 h-40 w-40 border border-accent-500/30" />
        <div className="absolute right-16 top-30 h-40 w-40 border border-accent-500/20" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-3 rounded-sm border border-accent-500/40 bg-accent-500/10 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-accent-400 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
            Electrical &amp; Mechanical Engineering Services
          </p>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Reliable Engineering Solutions for{" "}
            <span className="text-accent-400">Electrical</span> &amp;{" "}
            <span className="text-accent-400">Mechanical</span> Systems
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            We deliver professional electrical and mechanical services with a
            strong commitment to safety, quality, reliability, and project
            excellence.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <ButtonLink href="#services" size="lg">
              Our Services
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost" size="lg">
              <Phone className="h-5 w-5" aria-hidden="true" />
              Contact Us
            </ButtonLink>
          </div>

          <div className="mt-12 flex items-center gap-4 border-t border-white/10 pt-6 text-sm text-slate-400">
            <span className="font-mono text-xs uppercase tracking-widest">
              Installation
            </span>
            <span className="h-1 w-1 rounded-full bg-accent-500" />
            <span className="font-mono text-xs uppercase tracking-widest">
              Maintenance
            </span>
            <span className="h-1 w-1 rounded-full bg-accent-500" />
            <span className="font-mono text-xs uppercase tracking-widest">
              Inspection
            </span>
            <span className="h-1 w-1 rounded-full bg-accent-500" />
            <span className="font-mono text-xs uppercase tracking-widest">
              Technical Services
            </span>
          </div>
        </div>
      </div>

      {/* Hazard accent strip */}
      <div className="hazard-stripes absolute bottom-0 left-0 right-0 h-1.5 opacity-80" />
    </section>
  );
}
