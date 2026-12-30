"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { SiteSettings } from "@/types/agency";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Hero3DMockups } from "@/components/sections/Hero3DMockups";

export function HeroSection({ settings }: { settings: SiteSettings }) {
  const socials = [
    { label: "IG", name: "Instagram", href: settings.socialLinks.instagram },
    { label: "DR", name: "Dribbble", href: settings.socialLinks.dribbble },
    { label: "BE", name: "Behance", href: settings.socialLinks.behance },
    { label: "IN", name: "LinkedIn", href: settings.socialLinks.linkedin },
  ].filter((s) => Boolean(s.href));

  return (
    <section className="relative overflow-hidden bg-white swiss-grid-bg pt-8 pb-16 sm:pt-12 sm:pb-24 lg:min-h-[calc(100vh-80px)] flex items-center">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Side: Massive Stacked Typography + Intro + CTA */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-3 border border-black/15 bg-white px-3.5 py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF5C00] animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#111111]">
                {settings.city} · Worldwide Digital Flagships
              </span>
            </motion.div>

            <h1 className="font-display text-[17vw] sm:text-[12vw] lg:text-[7.2rem] xl:text-[8.6rem] leading-[0.86] tracking-[-0.03em] uppercase select-none">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[#111111]"
                >
                  CREATIVE
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block text-[#111111]"
                >
                  DESIGN
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block text-[#AAAAAA]"
                >
                  AGENCY
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="max-w-lg text-base sm:text-lg leading-relaxed text-[#191919]"
            >
              {settings.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="/contact"
                className="inline-flex items-center gap-3 bg-[#FF5C00] px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-white shadow-lg shadow-[#FF5C00]/20 transition-colors hover:bg-[#111111]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href="/portfolio"
                className="inline-flex items-center gap-2 border-2 border-[#111111] bg-white px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
              >
                <span>Explore Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>
            </motion.div>

            {/* Social Media Links */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#AAAAAA]">
                Follow Studio
              </span>
              <div className="flex items-center gap-4">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="text-xs font-extrabold uppercase tracking-wider text-[#111111] underline-offset-4 transition-colors hover:text-[#FF5C00] hover:underline"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Interactive 3D Composition of Floating Website Mockups */}
          <div className="lg:col-span-6">
            <Hero3DMockups />
          </div>
        </div>
      </div>
    </section>
  );
}
