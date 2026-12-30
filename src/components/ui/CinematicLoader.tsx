"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function CinematicLoader({ agencyName }: { agencyName: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const seen = sessionStorage.getItem("wt_intro_seen");
    if (!seen) {
      setVisible(true);
      sessionStorage.setItem("wt_intro_seen", "1");
      const timer = setTimeout(() => setVisible(false), 1150);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="cinematic-loader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] flex flex-col justify-between bg-[#111111] p-6 md:p-12 text-white"
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-[#AAAAAA]">
            <span>Creative Design &amp; Digital Agency</span>
            <span className="text-[#FF5C00]">2026 EDITION</span>
          </div>

          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[10vw] md:text-[7.5vw] leading-none tracking-tight text-white flex items-baseline gap-2"
            >
              <span>{agencyName}</span>
              <span className="inline-block h-4 w-4 md:h-6 md:w-6 bg-[#FF5C00]" />
            </motion.div>
          </div>

          <div className="w-full h-[2px] bg-white/10 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-[#FF5C00]"
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
