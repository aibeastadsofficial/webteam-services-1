"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import type { ProjectCategory, ProjectItem } from "@/types/agency";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "E-commerce",
  "Creative Agency",
  "Mobile App",
  "Corporate",
  "Branding",
  "SaaS Dashboard",
  "3D Landing Page",
];

export function ProjectsSection({ projects }: { projects: ProjectItem[] }) {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );
  const trackRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory, projects]);

  const scrollTrack = (direction: "prev" | "next") => {
    if (!trackRef.current) return;
    const width = trackRef.current.clientWidth;
    trackRef.current.scrollBy({
      left: direction === "next" ? width * 0.75 : -width * 0.75,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white py-20 sm:py-28 border-t border-black/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header + Controls */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
              03 / SELECTED WORK
            </p>
            <SplitTextReveal
              text="FEATURED PROJECTS"
              as="h2"
              className="font-display text-5xl sm:text-6xl lg:text-7xl text-[#111111]"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Scroll projects left"
              className="flex h-11 w-11 items-center justify-center border border-[#111111] bg-white text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Scroll projects right"
              className="flex h-11 w-11 items-center justify-center border border-[#111111] bg-[#111111] text-white transition-colors hover:bg-[#FF5C00] hover:border-[#FF5C00]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/portfolio"
              className="ml-2 inline-flex items-center gap-2 border border-black/15 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#111111] hover:border-[#FF5C00] hover:text-[#FF5C00]"
            >
              <span>All Case Studies</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "bg-[#FF5C00] text-white"
                    : "bg-[#F4F4F4] text-[#111111] hover:bg-[#111111] hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Horizontal Scrolling Gallery */}
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group relative flex-none w-[86vw] sm:w-[62vw] md:w-[48vw] lg:w-[40vw] max-w-[580px] snap-start"
            >
              <Link
                href={`/portfolio/${project.slug}`}
                data-cursor="CASE STUDY"
                className="block"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#111111] border border-black/10">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />

                  {/* Optional hover video preview */}
                  {project.hoverVideoUrl ? (
                    <video
                      src={project.hoverVideoUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  ) : null}

                  {/* Animated hover kinetic preview bar */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="bg-white/95 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#111111]">
                      {project.category}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF5C00] text-white opacity-0 scale-75 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5C00]">
                        {project.client} · {project.year}
                      </p>
                      <h3 className="mt-1 font-display text-3xl sm:text-4xl">
                        {project.title}
                      </h3>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/30 bg-white/10 backdrop-blur-sm transition-colors group-hover:bg-[#FF5C00] group-hover:border-[#FF5C00]">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-start justify-between gap-4">
                  <p className="text-sm leading-relaxed text-[#191919]/80 line-clamp-2">
                    {project.shortDesc}
                  </p>
                  {project.metrics[0] ? (
                    <div className="shrink-0 text-right">
                      <div className="font-display text-2xl text-[#FF5C00]">
                        {project.metrics[0].value}
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#AAAAAA]">
                        {project.metrics[0].label}
                      </div>
                    </div>
                  ) : null}
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
