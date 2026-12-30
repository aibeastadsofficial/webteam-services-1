"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";

export type ProcessTheme =
  | "charcoal"
  | "blue"
  | "orange"
  | "white"
  | "teal"
  | "indigo";

export interface ProcessStage {
  num: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  theme: ProcessTheme;
}

const THEME_STYLES: Record<
  ProcessTheme,
  {
    card: string;
    node: string;
    number: string;
    subtitle: string;
    body: string;
    pill: string;
    wireframe: string;
  }
> = {
  charcoal: {
    card: "bg-[#191919] text-white border-white/15",
    node: "bg-[#FF5C00] border-[#111111]",
    number: "text-[#FF5C00]",
    subtitle: "text-[#AAAAAA]",
    body: "text-white/80",
    pill: "bg-white/10 text-white",
    wireframe: "text-[#FF5C00]/85",
  },
  blue: {
    card: "bg-[#009FE3] text-[#111111] border-[#009FE3]",
    node: "bg-[#009FE3] border-white",
    number: "text-white",
    subtitle: "text-[#111111]/80",
    body: "text-[#111111]/90",
    pill: "bg-[#111111] text-white",
    wireframe: "text-white/85",
  },
  orange: {
    card: "bg-[#FF5C00] text-white border-[#FF5C00]",
    node: "bg-[#FF5C00] border-white",
    number: "text-[#111111]",
    subtitle: "text-[#111111]/85",
    body: "text-white/95",
    pill: "bg-[#111111] text-white",
    wireframe: "text-[#111111]/80",
  },
  white: {
    card: "bg-white text-[#111111] border-white",
    node: "bg-white border-[#FF5C00]",
    number: "text-[#FF5C00]",
    subtitle: "text-[#191919]/65",
    body: "text-[#191919]/85",
    pill: "bg-[#111111] text-white",
    wireframe: "text-[#009FE3]",
  },
  teal: {
    card: "bg-[#0F766E] text-white border-[#14B8A6]/40",
    node: "bg-[#14B8A6] border-white",
    number: "text-[#99F6E4]",
    subtitle: "text-white/80",
    body: "text-white/90",
    pill: "bg-[#111111]/85 text-white",
    wireframe: "text-[#99F6E4]/85",
  },
  indigo: {
    card: "bg-[#4338CA] text-white border-[#6366F1]/50",
    node: "bg-[#6366F1] border-white",
    number: "text-[#FF5C00]",
    subtitle: "text-white/80",
    body: "text-white/90",
    pill: "bg-white text-[#111111]",
    wireframe: "text-white/85",
  },
};

export const PROCESS_STAGES: ProcessStage[] = [
  {
    num: "01",
    title: "Discovery & Research",
    subtitle: "Audience, Telemetry & Market Positioning",
    description:
      "We audit your existing product, analytics, and competitive landscape to uncover high-leverage conversion and positioning opportunities.",
    deliverables: [
      "Stakeholder Workshops",
      "UX & Analytics Audit",
      "Technical Feasibility Map",
    ],
    theme: "charcoal",
  },
  {
    num: "02",
    title: "Strategy & Planning",
    subtitle: "Information Architecture & Sprint Blueprint",
    description:
      "We define site maps, data models, performance budgets, and milestone timelines so every design decision maps to measurable KPIs.",
    deliverables: [
      "Information Architecture",
      "Stack & Schema Spec",
      "Sprint Roadmap",
    ],
    theme: "blue",
  },
  {
    num: "03",
    title: "UI/UX Design",
    subtitle: "Swiss Editorial Systems & Interactive Prototypes",
    description:
      "Oversized condensed typography, tactile grids, 3D art direction, and interactive prototypes tested before a single line of production code ships.",
    deliverables: [
      "Design Token System",
      "High-Fidelity Screens",
      "Motion Direction",
    ],
    theme: "orange",
  },
  {
    num: "04",
    title: "Development & Integration",
    subtitle: "Next.js, WebGL, APIs & AI Pipelines",
    description:
      "Clean, strongly typed TypeScript engineering with SSR, Three.js scenes, headless CMS/DB persistence, and automated CI checks.",
    deliverables: [
      "Production Codebase",
      "CMS & Admin Console",
      "API & Third-Party Sync",
    ],
    theme: "white",
  },
  {
    num: "05",
    title: "Testing & Optimization",
    subtitle: "Core Web Vitals, Accessibility & Security QA",
    description:
      "Cross-device mobile stress testing, Lighthouse optimization, WCAG contrast verification, and automated end-to-end validation.",
    deliverables: [
      "95+ Lighthouse Tuning",
      "WCAG & Mobile QA",
      "Security & Load Checks",
    ],
    theme: "teal",
  },
  {
    num: "06",
    title: "Launch & Support",
    subtitle: "Zero-Downtime Rollout & Continuous Growth",
    description:
      "Edge deployment, real-time monitoring, team training on the Admin Console, and iterative CRO sprints post-launch.",
    deliverables: [
      "Production Cutover",
      "SEO & Sitemap Indexing",
      "Retainer & Iteration",
    ],
    theme: "indigo",
  },
];

function WireframeGlyph({ index }: { index: number }) {
  return (
    <motion.svg
      viewBox="0 0 180 180"
      className="h-28 w-28 sm:h-36 sm:w-36 shrink-0"
      animate={{ rotate: index % 2 === 0 ? [0, 360] : [360, 0] }}
      transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
    >
      {index === 0 && (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <circle cx="90" cy="90" r="64" strokeDasharray="6 6" />
          <circle cx="90" cy="90" r="40" />
          <line x1="90" y1="14" x2="90" y2="166" />
          <line x1="14" y1="90" x2="166" y2="90" />
        </g>
      )}
      {index === 1 && (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <rect x="30" y="30" width="120" height="120" />
          <rect
            x="50"
            y="50"
            width="80"
            height="80"
            transform="rotate(45 90 90)"
          />
          <circle cx="90" cy="90" r="14" fill="#FF5C00" stroke="none" />
        </g>
      )}
      {index === 2 && (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <polygon points="90,20 158,60 158,120 90,160 22,120 22,60" />
          <polygon points="90,46 134,72 134,108 90,134 46,108 46,72" />
          <line x1="90" y1="20" x2="90" y2="160" />
        </g>
      )}
      {index === 3 && (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <ellipse cx="90" cy="90" rx="68" ry="26" />
          <ellipse
            cx="90"
            cy="90"
            rx="68"
            ry="26"
            transform="rotate(60 90 90)"
          />
          <ellipse
            cx="90"
            cy="90"
            rx="68"
            ry="26"
            transform="rotate(120 90 90)"
          />
          <circle cx="90" cy="90" r="10" fill="#FF5C00" stroke="none" />
        </g>
      )}
      {index === 4 && (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <polygon points="90,18 160,144 20,144" />
          <polygon points="90,162 160,36 20,36" opacity="0.55" />
          <circle cx="90" cy="90" r="24" />
        </g>
      )}
      {index === 5 && (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <circle cx="90" cy="90" r="66" />
          <circle cx="90" cy="90" r="46" strokeDasharray="10 6" />
          <circle cx="90" cy="90" r="26" />
          <circle cx="90" cy="90" r="8" fill="#FF5C00" stroke="none" />
        </g>
      )}
    </motion.svg>
  );
}

export function ProcessSection({ compact = false }: { compact?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 70%"],
  });
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#111111] py-20 sm:py-28 text-white swiss-grid-dark overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#009FE3]">
              04 / METHODOLOGY
            </p>
            <SplitTextReveal
              text="SIX-STAGE EXECUTION ENGINE"
              as="h2"
              className="font-display text-5xl sm:text-6xl lg:text-7xl text-white"
            />
          </div>
          {compact ? (
            <Link
              href="/process"
              className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#009FE3] hover:bg-[#009FE3]"
            >
              <span>Deep Dive Process</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>

        <div className="relative pl-6 sm:pl-12">
          {/* Connecting Vertical Progress Track */}
          <div
            aria-hidden="true"
            className="absolute left-1.5 sm:left-3 top-0 bottom-0 w-[3px] bg-white/15"
          >
            <motion.div
              style={{ height: progressHeight }}
              className="w-full bg-gradient-to-b from-[#FF5C00] via-[#009FE3] via-[#14B8A6] to-[#6366F1]"
            />
          </div>

          <div className="space-y-6">
            {PROCESS_STAGES.map((stage, idx) => {
              const s = THEME_STYLES[stage.theme];
              return (
                <motion.div
                  key={stage.num}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className={`relative border p-6 sm:p-10 transition-colors ${s.card}`}
                >
                  {/* Node marker on rail */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] sm:-left-[45px] top-10 h-4 w-4 rounded-full border-2 ${s.node}`}
                  />

                  <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-2xl space-y-4">
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-display text-4xl sm:text-5xl ${s.number}`}
                        >
                          {stage.num}
                        </span>
                        <span
                          className={`text-xs font-bold uppercase tracking-[0.2em] ${s.subtitle}`}
                        >
                          {stage.subtitle}
                        </span>
                      </div>

                      <h3 className="font-display text-3xl sm:text-5xl">
                        {stage.num} — {stage.title}
                      </h3>

                      <p
                        className={`text-sm sm:text-base leading-relaxed ${s.body}`}
                      >
                        {stage.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {stage.deliverables.map((d) => (
                          <span
                            key={d}
                            className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${s.pill}`}
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className={`flex justify-end ${s.wireframe}`}>
                      <WireframeGlyph index={idx} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
