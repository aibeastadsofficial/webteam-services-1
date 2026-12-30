"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>("");
  const [variant, setVariant] = useState<"default" | "pointer" | "label">(
    "default"
  );

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 420, mass: 0.4 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isTouch || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorEl) {
        const label = cursorEl.getAttribute("data-cursor") || "";
        if (label) {
          setCursorLabel(label);
          setVariant("label");
          return;
        }
      }

      const clickable = target?.closest("a, button, [role='button']");
      if (clickable) {
        setCursorLabel("");
        setVariant("pointer");
      } else {
        setCursorLabel("");
        setVariant("default");
      }
    };

    const onLeave = () => {
      mouseX.set(-100);
      mouseY.set(-100);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:flex items-center justify-center"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.div
        animate={{
          width: variant === "label" ? 76 : variant === "pointer" ? 40 : 14,
          height: variant === "label" ? 76 : variant === "pointer" ? 40 : 14,
          backgroundColor:
            variant === "label"
              ? "#FF5C00"
              : variant === "pointer"
                ? "rgba(255, 92, 0, 0.16)"
                : "#FF5C00",
          borderColor:
            variant === "pointer" ? "#FF5C00" : "rgba(255, 92, 0, 0)",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 26 }}
        className="flex items-center justify-center rounded-full border-2 text-[11px] font-bold uppercase tracking-widest text-white shadow-lg"
      >
        {variant === "label" ? (
          <span className="px-1 text-center leading-none">{cursorLabel}</span>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
