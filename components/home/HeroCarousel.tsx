"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";
import { ResilientImage } from "@/components/ui/ResilientImage";
import type { HeroSlide } from "@/lib/data/home";

interface HeroCarouselProps {
  slides: HeroSlide[];
}

const AUTOPLAY_INTERVAL_MS = 6500;

export default function HeroCarousel({ slides }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fadingIndex, setFadingIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const slideCount = slides.length;

  const selectSlide = useCallback(
    (nextOrUpdater: number | ((prev: number) => number)) => {
      setActiveIndex((prev) => {
        const next =
          typeof nextOrUpdater === "function"
            ? nextOrUpdater(prev)
            : nextOrUpdater;
        if (next !== prev) {
          setFadingIndex(prev);
        }
        return next;
      });
    },
    [],
  );

  useEffect(() => {
    if (fadingIndex === null) return;
    const timeout = window.setTimeout(() => setFadingIndex(null), 750);
    return () => window.clearTimeout(timeout);
  }, [fadingIndex]);

  const goToNext = useCallback(() => {
    selectSlide((prev) => (prev + 1) % slideCount);
  }, [slideCount, selectSlide]);

  const goToPrev = useCallback(() => {
    selectSlide((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount, selectSlide]);

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;

    const timer = window.setInterval(goToNext, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, slideCount, goToNext]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToNext();
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = touchStartXRef.current - endX;
    touchStartXRef.current = null;

    if (Math.abs(delta) < 40) return;
    if (delta > 0) {
      goToNext();
    } else {
      goToPrev();
    }
  };

  if (slideCount === 0) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured DRGEM Systems"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[600px] md:h-[85vh] min-h-[540px] overflow-hidden bg-[#182042] focus:outline-none"
    >
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        const isFirst = index === 0;
        const nextIndex = (activeIndex + 1) % slideCount;
        const prevIndex = (activeIndex - 1 + slideCount) % slideCount;
        const shouldMountMedia =
          isActive ||
          index === fadingIndex ||
          index === nextIndex ||
          index === prevIndex;

        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive
                ? "opacity-100 z-10"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background images with subtle Ken Burns zoom on active/outgoing slide */}
            <div
              className={`absolute inset-0 ${
                isActive || index === fadingIndex
                  ? "animate-kenburns"
                  : "scale-100"
              }`}
            >
              {shouldMountMedia ? (
                <>
                  <div className="hidden md:block absolute inset-0">
                    <ResilientImage
                      src={slide.desktopImage}
                      alt={slide.alt}
                      fill
                      sizes="100vw"
                      preload={isFirst}
                      fetchPriority={isFirst ? "high" : undefined}
                      fallbackMode="banner"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="block md:hidden absolute inset-0">
                    <ResilientImage
                      src={slide.mobileImage}
                      alt={slide.alt}
                      fill
                      sizes="100vw"
                      preload={isFirst}
                      fetchPriority={isFirst ? "high" : undefined}
                      fallbackMode="banner"
                      className="object-cover object-center"
                    />
                  </div>
                </>
              ) : null}
            </div>

            {/* Dark multiply overlay + soft left gradient scrim for text legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#00000030] mix-blend-multiply pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#09112b]/75 via-[#09112b]/35 to-transparent pointer-events-none"
            />

            {/* Slide content */}
            <div className="relative z-20 flex h-full w-full items-center pl-[6%] pr-[6%] md:pl-[15%]">
              <div className="max-w-[680px]">
                {isFirst ? (
                  <h1 className="font-poppins text-[32px] md:text-[60px] font-semibold leading-[1.05] text-white tracking-[-0.015em]">
                    {slide.title}
                  </h1>
                ) : (
                  <h2 className="font-poppins text-[32px] md:text-[60px] font-semibold leading-[1.05] text-white tracking-[-0.015em]">
                    {slide.title}
                  </h2>
                )}

                <p className="mt-2.5 md:mt-3 font-poppins text-[18px] md:text-[24px] font-medium leading-[1.3] text-[#99D9E4]">
                  {slide.subtitle}
                </p>

                <p className="mt-4 md:mt-5 text-[14px] md:text-[18px] leading-[1.6] text-white/95 max-w-[600px]">
                  {slide.description}
                </p>

                <div className="mt-7 md:mt-8">
                  <Link
                    href={slide.ctaHref}
                    tabIndex={isActive ? 0 : -1}
                    className="inline-flex items-center justify-center rounded-[100px] border-2 border-white px-7 py-2.5 md:px-8 md:py-3 font-poppins text-[14px] md:text-[16px] font-medium text-white transition-colors duration-200 hover:border-[#00A0BC] hover:bg-[#00A0BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {slide.ctaLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Subtle Previous / Next arrow buttons */}
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Previous hero slide"
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-black/20 text-white/80 backdrop-blur-[2px] transition-all duration-200 hover:bg-[#00A0BC]/90 hover:text-white focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
      >
        <ChevronLeftIcon size={24} />
      </button>

      <button
        type="button"
        onClick={goToNext}
        aria-label="Next hero slide"
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-black/20 text-white/80 backdrop-blur-[2px] transition-all duration-200 hover:bg-[#00A0BC]/90 hover:text-white focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
      >
        <ChevronRightIcon size={24} />
      </button>

      {/* Bottom white dots + #00A0BC 32px active pill pagination */}
      <div
        role="tablist"
        aria-label="Hero slide pagination"
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5"
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${index + 1}: ${slide.title}`}
              onClick={() => selectSlide(index)}
              className={`h-[10px] rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isActive
                  ? "w-[32px] bg-[#00A0BC]"
                  : "w-[10px] bg-white/75 hover:bg-white"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
