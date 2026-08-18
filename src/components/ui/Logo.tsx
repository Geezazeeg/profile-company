import { site } from "../../config/site";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="8" fill="#0a1428" />
      <g stroke="#ff6b00" strokeWidth="2.4" strokeLinejoin="round" fill="none">
        <path d="M22 6 L11 22 h8 L15 34 L29 16 h-8 L22 6 z" fill="#ff6b00" stroke="none" />
      </g>
    </svg>
  );
}

export function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display text-lg font-bold tracking-tight ${
            variant === "dark" ? "text-navy-900" : "text-white"
          }`}
        >
          {site.name}
        </span>
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
            variant === "dark" ? "text-slate-500" : "text-slate-300"
          }`}
        >
          Electrical &amp; Mechanical
        </span>
      </span>
    </span>
  );
}
