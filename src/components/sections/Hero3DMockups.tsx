"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const HeroAmbientCanvas = dynamic(
  () => import("@/components/three/HeroAmbientCanvas"),
  { ssr: false }
);

interface MockupCard {
  id: string;
  slug: string;
  title: string;
  tag: string;
  image: string;
  depthClass: string;
  floatDelay: number;
  baseRotate: { x: number; y: number; z: number };
  accent: string;
}

const MOCKUPS: MockupCard[] = [
  {
    id: "m1",
    slug: "velox-obsidian-fintech",
    title: "VELOX TREASURY OS",
    tag: "SAAS / FINTECH",
    image: "/images/project-fintech.svg",
    depthClass: "lg:col-span-7 lg:translate-y-0 z-20",
    floatDelay: 0,
    baseRotate: { x: 4, y: -10, z: -1.5 },
    accent: "#FF5C00",
  },
  {
    id: "m2",
    slug: "kuro-atelier-ecommerce",
    title: "KURO ATELIER",
    tag: "HEADLESS COMMERCE",
    image: "/images/project-ecommerce.svg",
    depthClass: "lg:col-span-5 lg:-translate-y-6 z-30",
    floatDelay: 0.4,
    baseRotate: { x: -4, y: -14, z: 2 },
    accent: "#111111",
  },
  {
    id: "m3",
    slug: "monolith-3d-architecture",
    title: "MONOLITH 3D",
    tag: "WEBGL FLAGSHIP",
    image: "/images/project-3d.svg",
    depthClass: "lg:col-span-5 lg:translate-y-4 z-10",
    floatDelay: 0.8,
    baseRotate: { x: 6, y: -8, z: 1 },
    accent: "#009FE3",
  },
  {
    id: "m4",
    slug: "pulse-ai-mobile-banking",
    title: "PULSE AI COPILOT",
    tag: "MOBILE / AI",
    image: "/images/project-mobile.svg",
    depthClass: "lg:col-span-7 lg:-translate-y-2 z-20",
    floatDelay: 1.2,
    baseRotate: { x: -3, y: -12, z: -1 },
    accent: "#FF5C00",
  },
];

export function Hero3DMockups() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [enable3D, setEnable3D] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [0, 4]);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isSmall = window.innerWidth < 768;
    const lowCores =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 2;

    if (reduced || isSmall || lowCores) {
      setEnable3D(false);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enable3D || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const resetPointer = () => setPointer({ x: 0, y: 0 });

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetPointer}
      className="relative flex items-center justify-center min-h-[420px] sm:min-h-[520px] lg:min-h-[620px] perspective-1600"
    >
      {/* Lazy-loaded Three.js ambient geometric wireframe */}
      {enable3D ? <HeroAmbientCanvas /> : null}

      {/* Floating 3D Mockup Stage */}
      <motion.div
        style={
          enable3D
            ? {
                scale: scrollScale,
                rotateZ: scrollRotate,
              }
            : undefined
        }
        className="relative z-10 grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 preserve-3d"
      >
        {MOCKUPS.map((card, index) => {
          const depthMultiplier = (index % 2 === 0 ? 1 : 1.45) * 10;
          const rx = enable3D
            ? card.baseRotate.x - pointer.y * depthMultiplier
            : 0;
          const ry = enable3D
            ? card.baseRotate.y + pointer.x * depthMultiplier
            : 0;
          const tz = enable3D ? (index % 2 === 0 ? 22 : 48) : 0;

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 28 }}
              animate={{
                opacity: 1,
                y: enable3D ? [0, -9, 0] : 0,
              }}
              transition={{
                opacity: { duration: 0.6, delay: 0.12 * index },
                y: enable3D
                  ? {
                      duration: 4.5 + index * 0.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: card.floatDelay,
                    }
                  : { duration: 0.5 },
              }}
              className={`${card.depthClass}`}
            >
              <Link
                href={`/portfolio/${card.slug}`}
                data-cursor="VIEW"
                style={{
                  transform: enable3D
                    ? `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${card.baseRotate.z}deg) translateZ(${tz}px)`
                    : undefined,
                  transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="group block overflow-hidden rounded-xl border border-black/15 bg-white shadow-[0_28px_60px_-18px_rgba(17,17,17,0.28)] hover:border-[#FF5C00] hover:shadow-[0_34px_70px_-15px_rgba(255,92,0,0.28)]"
              >
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between border-b border-black/10 bg-[#F4F4F4] px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#FF5C00]" />
                    <span className="h-2 w-2 rounded-full bg-[#111111]/25" />
                    <span className="h-2 w-2 rounded-full bg-[#111111]/25" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#111111]/60">
                    {card.tag}
                  </span>
                </div>

                {/* Screenshot Preview */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#111111]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end justify-between p-4">
                    <span className="font-display text-xl text-white">
                      {card.title}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5C00] text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
