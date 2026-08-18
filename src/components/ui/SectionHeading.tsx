import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`max-w-3xl ${
        align === "center" ? "mx-auto text-center" : "text-left"
      }`}
    >
      <span
        className={`inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] ${
          dark ? "text-accent-400" : "text-accent-600"
        }`}
      >
        <span className="h-px w-6 bg-current" aria-hidden="true" />
        {eyebrow}
        {align === "center" && (
          <span className="h-px w-6 bg-current" aria-hidden="true" />
        )}
      </span>
      <h2
        className={`mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
