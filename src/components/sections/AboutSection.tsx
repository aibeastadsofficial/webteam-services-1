"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/types/agency";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function AboutSection({
  team,
  compact = true,
}: {
  team: TeamMember[];
  compact?: boolean;
}) {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const values = [
    {
      num: "01",
      title: "Swiss Editorial Rigor",
      desc: "Hierarchy, breathing room, and unmistakable typography before decorative clutter.",
    },
    {
      num: "02",
      title: "Engineering Depth",
      desc: "Production Next.js, Three.js, and resilient APIs tuned for sub-second interaction.",
    },
    {
      num: "03",
      title: "Commercial Impact",
      desc: "Every launch is measured against conversion rate, lead quality, and retention.",
    },
  ];

  return (
    <section className="bg-[#F4F4F4] py-20 sm:py-28 border-t border-black/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
              06 / ABOUT THE STUDIO
            </p>
            <SplitTextReveal
              text="WHERE SWISS DESIGN MEETS SYSTEMS ENGINEERING"
              as="h2"
              className="font-display text-5xl sm:text-6xl lg:text-7xl text-[#111111]"
            />
            <p className="text-base sm:text-lg leading-relaxed text-[#191919]/85">
              We are a multidisciplinary team of creative directors, 3D WebGL
              technologists, and full-stack software architects. We partner with
              ambitious brands to build iconic digital flagships and durable
              software products.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {values.map((v) => (
                <div
                  key={v.num}
                  className="border border-black/10 bg-white p-5 space-y-2"
                >
                  <span className="text-xs font-extrabold text-[#FF5C00]">
                    {v.num}
                  </span>
                  <h3 className="font-display text-xl text-[#111111]">
                    {v.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#191919]/75">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>

            {compact ? (
              <div className="pt-2">
                <MagneticButton
                  href="/about"
                  className="inline-flex items-center gap-3 bg-[#111111] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#FF5C00]"
                >
                  <span>Inside Our Studio</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            ) : null}
          </div>

          <div ref={imageWrapRef} className="lg:col-span-6">
            <div className="relative overflow-hidden border border-black/15 bg-[#111111]">
              <motion.img
                style={{ y }}
                src="/images/studio-interior.svg"
                alt="WEBTEAM Creative Agency Studio"
                className="w-full aspect-[16/10] object-cover scale-105"
              />
              <div className="absolute bottom-4 left-4 bg-[#111111]/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white">
                SAN FRANCISCO · ZURICH · REMOTE
              </div>
            </div>
          </div>
        </div>

        {/* Team Strip */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {team.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex items-center gap-5 border border-black/10 bg-white p-5 transition-colors hover:border-[#FF5C00]"
            >
              <img
                src={member.imageUrl}
                alt={member.name}
                className="h-20 w-20 shrink-0 object-cover bg-[#111111]"
              />
              <div>
                <h3 className="font-display text-2xl text-[#111111]">
                  {member.name}
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF5C00]">
                  {member.role}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#191919]/75 line-clamp-2">
                  {member.specialty}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
