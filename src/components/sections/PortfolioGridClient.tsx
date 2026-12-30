"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import type { ProjectCategory, ProjectItem } from "@/types/agency";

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

export function PortfolioGridClient({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const q = query.trim().toLowerCase();
      const searchOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && searchOk;
    });
  }, [category, projects, query]);

  return (
    <div className="space-y-10">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-black/10 pb-8">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                category === cat
                  ? "bg-[#FF5C00] text-white"
                  : "bg-[#F4F4F4] text-[#111111] hover:bg-[#111111] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#AAAAAA]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tags..."
            aria-label="Search portfolio projects"
            className="w-full border border-black/15 bg-[#F4F4F4] py-2.5 pl-10 pr-4 text-xs font-medium text-[#111111] focus:border-[#FF5C00] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Asymmetrical Editorial Grid */}
      {filtered.length === 0 ? (
        <div className="border border-black/10 bg-[#F4F4F4] p-12 text-center">
          <p className="font-display text-3xl text-[#111111]">
            NO PROJECTS MATCH YOUR FILTER
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-4 bg-[#FF5C00] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {filtered.map((project, idx) => {
            const isWide = idx % 3 === 0;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={`group ${
                  isWide ? "md:col-span-12 lg:col-span-8" : "md:col-span-6 lg:col-span-4"
                }`}
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  data-cursor="CASE STUDY"
                  className="block border border-black/10 bg-white transition-colors hover:border-[#FF5C00]"
                >
                  <div
                    className={`relative overflow-hidden bg-[#111111] ${
                      isWide ? "aspect-[16/9]" : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#111111]">
                      {project.category}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5C00]">
                        {project.client} · {project.year}
                      </div>
                      <h2 className="font-display text-3xl sm:text-4xl text-[#111111]">
                        {project.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#191919]/75 max-w-xl">
                        {project.shortDesc}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tags.map((t) => (
                          <span
                            key={t}
                            className="bg-[#F4F4F4] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#111111]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#111111] text-white transition-colors group-hover:bg-[#FF5C00]">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
