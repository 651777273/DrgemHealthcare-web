"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { ResilientImage } from "@/components/ui/ResilientImage";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
} from "@/components/ui/Icons";
import type { HomeNewsPost } from "@/lib/data/home";
import { NEWS_SECTION } from "@/lib/data/home";

interface NewsCarouselProps {
  posts: HomeNewsPost[];
}

export default function NewsCarousel({ posts }: NewsCarouselProps) {
  const [visibleCount, setVisibleCount] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const maxIndex = Math.max(0, posts.length - visibleCount);
  const clampedIndex = Math.min(activeIndex, maxIndex);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => {
      const current = Math.min(prev, maxIndex);
      return current <= 0 ? maxIndex : current - 1;
    });
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => {
      const current = Math.min(prev, maxIndex);
      return current >= maxIndex ? 0 : current + 1;
    });
  }, [maxIndex]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = touchStartXRef.current - endX;
    touchStartXRef.current = null;

    if (Math.abs(delta) < 40) return;
    if (delta > 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  if (posts.length === 0) return null;

  const stopCount = maxIndex + 1;
  const translatePercent = (clampedIndex * 100) / visibleCount;

  return (
    <section
      aria-labelledby="latest-news-heading"
      className="w-full bg-[#EFF1F6]"
    >
      <div className="max-w-[1200px] mx-auto px-6 py-[80px] md:pt-[160px] md:pb-[120px]">
        <div className="max-w-[920px] mx-auto text-center">
          <h2
            id="latest-news-heading"
            className="font-poppins text-[38px] md:text-[70px] font-medium leading-[1.12] tracking-[-0.02em] text-black"
          >
            {NEWS_SECTION.heading}
          </h2>
          <p className="mt-4 md:mt-6 text-[16px] md:text-[20px] leading-[1.6] text-[#505050]">
            {NEWS_SECTION.subtitle}
          </p>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Latest DRGEM News carousel"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative mt-10 md:mt-14 focus:outline-none"
        >
          {/* Outside prev chevron button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous news posts"
            className="hidden xl:flex absolute -left-14 top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-full text-[#8A94BC] transition-colors duration-200 hover:text-[#2D376E] focus-visible:outline-2 focus-visible:outline-[#2D376E] cursor-pointer"
          >
            <ChevronLeftIcon size={32} />
          </button>

          {/* Carousel viewport */}
          <div className="overflow-hidden -mx-[15px] py-2">
            <div
              className="flex transition-transform duration-500 ease-out will-change-transform"
              style={{
                transform: `translateX(-${translatePercent}%)`,
              }}
            >
              {posts.map((post, idx) => {
                const shouldMountMedia =
                  idx >= Math.max(0, clampedIndex - 1) &&
                  idx <= clampedIndex + visibleCount;
                return (
                <article
                  key={post.id}
                  className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-[15px]"
                >
                  <div className="flex h-full flex-col overflow-hidden rounded-[15px] bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
                    <Link
                      href={`/${post.slug}`}
                      className="group relative block aspect-square w-full overflow-hidden bg-slate-100"
                    >
                      {shouldMountMedia ? (
                        <ResilientImage
                          src={post.image}
                          alt={post.alt}
                          fill
                          fallbackLabel={post.title}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      ) : null}
                    </Link>

                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="font-poppins text-[19px] md:text-[20px] font-bold leading-[1.35] text-black line-clamp-2">
                        <Link
                          href={`/${post.slug}`}
                          className="transition-colors duration-200 hover:text-[#00A0BC]"
                        >
                          {post.title}
                        </Link>
                      </h2>

                      <time className="mt-2.5 block text-[14px] font-bold text-black">
                        {post.date}
                      </time>

                      <p className="mt-3 flex-1 text-[14px] md:text-[15px] leading-[1.6] text-[#505050] line-clamp-3">
                        {post.excerpt}
                      </p>

                      <div className="mt-5 flex justify-end">
                        <Link
                          href={`/${post.slug}`}
                          className="inline-flex items-center gap-2 rounded-full bg-[#00A0BC] px-5 py-2 font-poppins text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#2D376E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A0BC]"
                        >
                          <span>Read more</span>
                          <SearchIcon size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
                );
              })}
            </div>
          </div>

          {/* Outside next chevron button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next news posts"
            className="hidden xl:flex absolute -right-14 top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-full text-[#8A94BC] transition-colors duration-200 hover:text-[#2D376E] focus-visible:outline-2 focus-visible:outline-[#2D376E] cursor-pointer"
          >
            <ChevronRightIcon size={32} />
          </button>
        </div>

        {/* Tablet & mobile arrow controls + pagination pill & dots */}
        <div className="mt-8 md:mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous news posts"
            className="flex xl:hidden h-9 w-9 items-center justify-center rounded-full text-[#8A94BC] transition-colors hover:text-[#2D376E] cursor-pointer"
          >
            <ChevronLeftIcon size={24} />
          </button>

          <div
            role="tablist"
            aria-label="News carousel pagination"
            className="flex items-center gap-2"
          >
            {Array.from({ length: stopCount }).map((_, index) => {
              const isActive = index === clampedIndex;
              return (
                <button
                  key={index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show news group starting at item ${index + 1}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-[10px] rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D376E] ${
                    isActive
                      ? "w-[32px] bg-[#2D376E]"
                      : "w-[10px] bg-[#8A94BC]/45 hover:bg-[#8A94BC]"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next news posts"
            className="flex xl:hidden h-9 w-9 items-center justify-center rounded-full text-[#8A94BC] transition-colors hover:text-[#2D376E] cursor-pointer"
          >
            <ChevronRightIcon size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
