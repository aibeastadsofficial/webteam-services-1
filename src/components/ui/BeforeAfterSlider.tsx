"use client";

import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  beforeLabel = "Before",
  afterLabel = "After",
  title,
}: {
  beforeUrl: string;
  afterUrl: string;
  beforeLabel?: string;
  afterLabel?: string;
  title: string;
}) {
  const [position, setPosition] = useState(50);
  const wrapRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em]">
        <span className="text-[#AAAAAA]">{beforeLabel}</span>
        <span className="text-[#FF5C00]">Drag to Compare</span>
        <span className="text-[#111111]">{afterLabel}</span>
      </div>

      <div
        ref={wrapRef}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === "touch") {
            updateFromClientX(e.clientX);
          }
        }}
        onClick={(e) => updateFromClientX(e.clientX)}
        className="relative aspect-[16/10] w-full overflow-hidden border border-black/15 bg-[#111111] select-none cursor-ew-resize touch-none"
      >
        {/* After image (base) */}
        <img
          src={afterUrl}
          alt={`${title} — ${afterLabel}`}
          draggable={false}
          className="h-full w-full object-cover"
        />

        {/* Before image (clipped) */}
        <div
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          className="absolute inset-0"
        >
          <img
            src={beforeUrl}
            alt={`${title} — ${beforeLabel}`}
            draggable={false}
            className="h-full w-full object-cover grayscale contrast-125"
          />
          <span className="absolute left-4 top-4 bg-[#111111] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
            {beforeLabel}
          </span>
        </div>

        <span className="absolute right-4 top-4 bg-[#FF5C00] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
          {afterLabel}
        </span>

        {/* Divider Line & Handle */}
        <div
          style={{ left: `${position}%` }}
          className="absolute top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[#FF5C00]"
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#FF5C00] text-white shadow-xl">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>
      </div>

      <input
        type="range"
        min={4}
        max={96}
        value={Math.round(position)}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Before and after comparison slider"
        className="w-full accent-[#FF5C00] cursor-pointer"
      />
    </div>
  );
}
