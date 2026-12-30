"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import type { TestimonialItem } from "@/types/agency";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!railRef.current || e.pointerType === "touch") return;
    setDragging(true);
    dragState.current = {
      startX: e.pageX - railRef.current.offsetLeft,
      scrollLeft: railRef.current.scrollLeft,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !railRef.current) return;
    e.preventDefault();
    const x = e.pageX - railRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.35;
    railRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDrag = () => setDragging(false);

  const nudge = (dir: "left" | "right") => {
    if (!railRef.current) return;
    railRef.current.scrollBy({
      left: dir === "right" ? 420 : -420,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white py-20 sm:py-28 border-t border-black/10 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
              05 / CLIENT PERSPECTIVES
            </p>
            <SplitTextReveal
              text="TRUSTED BY AMBITIOUS LEADERS"
              as="h2"
              className="font-display text-5xl sm:text-6xl lg:text-7xl text-[#111111]"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs font-bold uppercase tracking-[0.18em] text-[#AAAAAA] mr-2">
              Drag or Swipe
            </span>
            <button
              type="button"
              onClick={() => nudge("left")}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#111111] bg-white text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => nudge("right")}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#111111] bg-[#FF5C00] border-[#FF5C00] text-white transition-colors hover:bg-[#111111] hover:border-[#111111]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Photographic Cards Gallery */}
        <div
          ref={railRef}
          data-cursor="DRAG"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={stopDrag}
          onPointerLeave={stopDrag}
          className={`flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar select-none ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {testimonials.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group relative flex-none w-[80vw] sm:w-[340px] md:w-[370px] h-[480px] sm:h-[530px] overflow-hidden bg-[#111111] snap-start"
            >
              {/* Tall Portrait Photograph */}
              <img
                src={item.imageUrl}
                alt={`${item.clientName} — ${item.company}`}
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />

              {/* Orange Gradient Overlay at Bottom */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#FF5C00] via-[#FF5C00]/70 to-transparent opacity-95 transition-opacity duration-300"
              />

              {/* Card Copy */}
              <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-7 text-white">
                <div className="flex items-center justify-between">
                  <span className="bg-[#111111]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                    {item.company}
                  </span>
                  <Quote className="h-6 w-6 text-white/90" />
                </div>

                <div className="space-y-4">
                  <p className="text-base sm:text-lg font-medium leading-snug text-white">
                    “{item.quote}”
                  </p>
                  <div className="border-t border-white/35 pt-3">
                    <div className="font-display text-2xl tracking-wide text-white">
                      {item.clientName}
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
                      {item.role} · {item.company}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
