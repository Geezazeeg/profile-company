import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView";
import { stats } from "../config/site";

interface StatItem {
  value: number;
  label: string;
  suffix: string;
  display: string;
}

function Counter({ item }: { item: StatItem }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView || item.value <= 0) return;
    const duration = 1800;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * item.value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, item.value]);

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl font-bold text-accent-400 sm:text-5xl">
        {item.value > 0 ? (
          <>
            {current}
            {item.suffix}
          </>
        ) : (
          item.display
        )}
      </p>
      <p className="mt-3 text-sm font-medium uppercase tracking-wider text-slate-400">
        {item.label}
      </p>
    </div>
  );
}

export function Statistics() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20">
      <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px bg-accent-500/40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((item) => (
            <Counter key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
