"use client";

import { useState } from "react";
import { ResilientImage } from "@/components/ui/ResilientImage";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";
import type { HistoryTimelineSlide } from "@/lib/data/company";

interface HistoryTimelineSliderProps {
  slides: HistoryTimelineSlide[];
}

export function HistoryTimelineSlider({ slides }: HistoryTimelineSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (slides.length === 0) return null;

  const currentSlide = slides[activeIndex] ?? slides[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="mt-10">
      {/* Slide switcher tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="DRGEM history eras"
          className="flex flex-wrap gap-3"
        >
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`rounded-full px-5 py-2.5 text-[14px] md:text-[15px] font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#2D376E] text-white shadow-sm"
                    : "bg-white text-[#2D376E] border border-[#2D376E]/20 hover:border-[#00A0BC] hover:text-[#00A0BC]"
                }`}
              >
                {slide.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous history slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2D376E]/20 bg-white text-[#2D376E] transition-colors hover:border-[#00A0BC] hover:bg-[#00A0BC] hover:text-white cursor-pointer"
          >
            <ChevronLeftIcon size={20} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next history slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2D376E]/20 bg-white text-[#2D376E] transition-colors hover:border-[#00A0BC] hover:bg-[#00A0BC] hover:text-white cursor-pointer"
          >
            <ChevronRightIcon size={20} />
          </button>
        </div>
      </div>

      {/* Active timeline slide */}
      <div
        role="tabpanel"
        aria-label={currentSlide.tabLabel}
        className="mt-6 overflow-hidden rounded-[15px] border border-[#2D376E]/10 bg-white shadow-sm"
      >
        <div className="bg-gradient-to-r from-[#2D376E] via-[#3C4D8F] to-[#00A0BC] px-6 py-7 md:px-10 md:py-8 text-white">
          <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-[12px] font-semibold uppercase tracking-wider text-[#D9F1F5]">
            {currentSlide.eraLabel}
          </span>
          <h3 className="mt-3 font-poppins text-[22px] md:text-[28px] font-semibold leading-[1.25]">
            {currentSlide.headline}
          </h3>
          <p className="mt-2 max-w-[760px] text-[14px] md:text-[16px] leading-[1.6] text-white/90">
            {currentSlide.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-3 md:p-10 bg-[#EBF7FA]/45">
          {currentSlide.highlights.map((item) => (
            <article
              key={item.title}
              className="relative flex flex-col rounded-[15px] border border-[#00A0BC]/20 bg-white p-6 shadow-xs"
            >
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-3 w-3 rounded-full bg-[#00A0BC] shrink-0" />
                <span className="text-[13px] font-bold uppercase tracking-wide text-[#00A0BC]">
                  {item.period}
                </span>
              </div>
              <h4 className="font-poppins text-[18px] md:text-[20px] font-semibold text-[#2D376E]">
                {item.title}
              </h4>
              <ul className="mt-3 space-y-2.5 text-[14px] leading-[1.6] text-[#505050]">
                {item.details.map((detail, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2D376E]/50" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      {/* Pagination indicator pills */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to history slide ${index + 1}`}
              className={`h-[10px] rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "w-[32px] bg-[#2D376E]"
                  : "w-[10px] bg-[#8A94BC]/45 hover:bg-[#8A94BC]"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

interface AboutVideoPlayerProps {
  thumbnailImage: string;
  thumbnailAlt: string;
  youtubeId: string;
  youtubeTitle: string;
}

export function AboutVideoPlayer({
  thumbnailImage,
  thumbnailAlt,
  youtubeId,
  youtubeTitle,
}: AboutVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-[15px] bg-[#161e3c] shadow-lg aspect-video w-full">
      {isPlaying ? (
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={youtubeTitle}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Play ${youtubeTitle}`}
          className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#00A0BC]"
        >
          <ResilientImage
            src={thumbnailImage}
            alt={thumbnailAlt}
            fill
            fallbackLabel={youtubeTitle}
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[#101835]/30 transition-colors duration-300 group-hover:bg-[#101835]/20" />
          <span className="absolute left-1/2 top-1/2 flex h-18 w-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#00A0BC]/95 text-white shadow-xl ring-8 ring-white/25 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#2D376E]">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="ml-1"
            >
              <path d="M8 5.14v14l11-7-11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
