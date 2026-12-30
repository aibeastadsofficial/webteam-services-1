"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { CompanyStat } from "@/types/agency";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";

function AnimatedCounter({
  value,
  prefix,
  suffix,
  active,
}: {
  value: number;
  prefix: string;
  suffix: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const duration = 1400;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, value]);

  return (
    <span className="font-display text-6xl sm:text-7xl lg:text-8xl tracking-tight text-white">
      {prefix}
      {active ? display : 0}
      {suffix}
    </span>
  );
}

export function StatsSection({ stats }: { stats: CompanyStat[] }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#FF5C00] py-20 sm:py-28 text-white"
    >
      {/* Subtle geometric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[28px] border-white/10"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-white/25 pb-10">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#111111]">
              01 / MEASURED OUTPUT
            </p>
            <SplitTextReveal
              text="OUR WORK SPEAKS THROUGH NUMBERS"
              as="h2"
              className="font-display text-5xl sm:text-6xl lg:text-7xl max-w-4xl text-white"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/90">
            Editable agency benchmarks managed live from our Studio Console.
            Every engagement is tracked against speed, conversion, and retention.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex flex-col justify-between border-l-2 border-white/30 pl-5 py-2"
            >
              <AnimatedCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                active={inView}
              />
              <div className="mt-4">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-[#111111]">
                  {stat.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
