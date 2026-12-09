"use client";

import { useState } from "react";
import { ResilientImage } from "@/components/ui/ResilientImage";
import { JADE_HOTSPOTS, type JadeHotspotItem } from "@/lib/data/products";

export function JadeHotspots() {
  const [activeId, setActiveId] = useState<string>(JADE_HOTSPOTS[0].id);

  const activeSpot: JadeHotspotItem =
    JADE_HOTSPOTS.find((item) => item.id === activeId) ?? JADE_HOTSPOTS[0];

  return (
    <div className="mx-auto mt-10 max-w-[1060px]">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-[660px] overflow-hidden rounded-[18px] bg-white/95 p-4 shadow-2xl">
            <div className="relative h-full w-full">
              <ResilientImage
                src="/wp-content/uploads/2025/04/Point_JADE.png"
                alt="JADE Portable and Mobile X-ray Interactive System Diagram"
                fill
                fallbackLabel="JADE System Diagram"
                sizes="(max-width: 1024px) 100vw, 660px"
                className="object-contain"
              />

              {JADE_HOTSPOTS.map((spot) => {
                const isSelected = spot.id === activeSpot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    aria-label={`Inspect point ${spot.number}: ${spot.title}`}
                    aria-pressed={isSelected}
                    style={{
                      left: `${spot.xPercent}%`,
                      top: `${spot.yPercent}%`,
                    }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border-2 text-[13px] font-bold shadow-md transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isSelected
                        ? "scale-110 border-white bg-[#2D376E] text-white ring-4 ring-[#00A0BC]/45"
                        : "border-white bg-[#00A0BC] text-white hover:scale-105 hover:bg-[#2D376E]"
                    }`}
                  >
                    <span>{spot.number}</span>
                    {!isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full animate-ping bg-[#00A0BC]/40 pointer-events-none"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[16px] border border-white/15 bg-white/10 p-6 backdrop-blur-sm text-left">
            <span className="inline-flex items-center rounded-full bg-[#00A0BC] px-3 py-1 text-[12px] font-semibold uppercase tracking-wide text-white">
              Feature Point {activeSpot.number} of {JADE_HOTSPOTS.length}
            </span>
            <h3 className="mt-3 font-poppins text-[22px] font-semibold leading-[1.3] text-white">
              {activeSpot.title}
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-white/90">
              {activeSpot.description}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2">
              {JADE_HOTSPOTS.map((spot) => {
                const isSelected = spot.id === activeSpot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    className={`flex items-center gap-2 rounded-[10px] px-3 py-2 text-left text-[12.5px] font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-white text-[#2D376E] shadow-sm"
                        : "bg-white/10 text-white/85 hover:bg-white/20 hover:text-white"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                        isSelected
                          ? "bg-[#00A0BC] text-white"
                          : "bg-white/20 text-white"
                      }`}
                    >
                      {spot.number}
                    </span>
                    <span className="truncate">{spot.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
