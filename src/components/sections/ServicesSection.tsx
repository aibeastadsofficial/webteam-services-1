"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Cpu,
  Globe,
  Layers,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { CardTheme, ServiceItem } from "@/types/agency";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Smartphone,
  Layers,
  Cpu,
  ShoppingBag,
  TrendingUp,
  Compass,
  Sparkles,
};

const THEME_CLASSES: Record<CardTheme, string> = {
  black:
    "bg-[#111111] text-white border-[#111111] hover:bg-[#FF5C00] hover:text-white hover:border-[#FF5C00]",
  white:
    "bg-white text-[#111111] border-black/15 hover:bg-[#111111] hover:text-white hover:border-[#111111]",
  orange:
    "bg-[#FF5C00] text-white border-[#FF5C00] hover:bg-[#111111] hover:text-white hover:border-[#111111]",
  blue:
    "bg-[#009FE3] text-white border-[#009FE3] hover:bg-[#111111] hover:text-white hover:border-[#111111]",
};

export function ServicesSection({
  services,
  showAllLink = true,
}: {
  services: ServiceItem[];
  showAllLink?: boolean;
}) {
  return (
    <section className="bg-[#F4F4F4] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
              02 / CAPABILITIES
            </p>
            <SplitTextReveal
              text="FULL-SPECTRUM DIGITAL CRAFT"
              as="h2"
              className="font-display text-5xl sm:text-6xl lg:text-7xl text-[#111111]"
            />
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <p className="max-w-md text-sm leading-relaxed text-[#191919]/80 lg:text-right">
              Eight specialized disciplines engineered under one roof—from
              brand identity and interactive 3D flagships to AI automation.
            </p>
            {showAllLink ? (
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#111111] hover:text-[#FF5C00]"
              >
                <span>View All Capabilities</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName] || Globe;
            const themeClass =
              THEME_CLASSES[service.colorTheme] || THEME_CLASSES.white;
            const isLight = service.colorTheme === "white";

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  data-cursor="EXPLORE"
                  className={`group flex h-full min-h-[310px] flex-col justify-between border p-7 sm:p-8 transition-all duration-300 ${themeClass}`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center border transition-colors duration-300 ${
                        isLight
                          ? "border-black/15 text-[#FF5C00] group-hover:border-white/25 group-hover:text-white"
                          : "border-white/25 text-white"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`text-xs font-bold tracking-[0.2em] ${
                        isLight
                          ? "text-[#AAAAAA] group-hover:text-white/60"
                          : "text-white/70"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="my-6 space-y-3">
                    <h3 className="font-display text-2xl sm:text-3xl leading-[1.02]">
                      {service.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed transition-colors duration-300 ${
                        isLight
                          ? "text-[#191919]/75 group-hover:text-white/85"
                          : "text-white/85"
                      }`}
                    >
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-current/15 pt-4 text-xs font-bold uppercase tracking-[0.16em]">
                    <span>{service.timeline}</span>
                    <span className="inline-flex items-center gap-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      <span>Details</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
