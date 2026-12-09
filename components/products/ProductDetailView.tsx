"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckIcon, ChevronRightIcon } from "@/components/ui/Icons";
import { ResilientImage } from "@/components/ui/ResilientImage";
import { JadeHotspots } from "@/components/products/JadeHotspots";
import { mediaUrl } from "@/lib/media";
import {
  PRODUCT_PAGES,
  type DetailSection,
  type InteractiveTabItem,
  type ProductDetailPageData,
} from "@/lib/data/products";

interface ProductDetailViewProps {
  product: ProductDetailPageData;
}

function LazyProductVideo({
  video,
  poster,
  alt,
  aspectClass,
}: {
  video: string;
  poster?: string;
  alt: string;
  aspectClass: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  const videoSrc = shouldLoad
    ? retryCount > 0
      ? `${mediaUrl(video)}?retry=${retryCount}`
      : mediaUrl(video)
    : undefined;

  return (
    <div
      ref={containerRef}
      className={`relative ${aspectClass} w-full overflow-hidden rounded-[15px] bg-[#161e42] shadow-sm`}
    >
      <video
        src={videoSrc}
        poster={poster ? mediaUrl(poster) : undefined}
        autoPlay={shouldLoad}
        muted
        loop
        playsInline
        controls
        preload={shouldLoad ? "metadata" : "none"}
        aria-label={alt}
        onError={() => {
          if (retryCount < 2) {
            window.setTimeout(() => setRetryCount((c) => c + 1), 900 + retryCount * 800);
          }
        }}
        className="h-full w-full object-cover"
      >
        Your browser does not support embedded MP4 playback.
      </video>
    </div>
  );
}

function MediaFrame({
  image,
  video,
  alt,
  poster,
  aspectClass = "aspect-[16/10]",
}: {
  image?: string;
  video?: string;
  alt: string;
  poster?: string;
  aspectClass?: string;
}) {
  if (video) {
    return (
      <LazyProductVideo
        video={video}
        poster={poster}
        alt={alt}
        aspectClass={aspectClass}
      />
    );
  }

  if (image) {
    const isDiagramOrPng =
      image.endsWith(".png") || image.includes("1024x461") || image.includes("Etc_GEMPACS") || image.includes("Etc_RADMAX");
    return (
      <div
        className={`relative ${aspectClass} w-full overflow-hidden rounded-[15px] ${
          isDiagramOrPng ? "bg-white border border-slate-100" : "bg-[#f4f7fb]"
        } shadow-sm`}
      >
        <ResilientImage
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
          className={
            isDiagramOrPng
              ? "object-contain object-center p-2"
              : "object-cover object-center"
          }
        />
      </div>
    );
  }

  return null;
}

function SystemTypesTabs({
  heading,
  description,
  tabs,
  background = "white",
}: {
  heading: string;
  description: string;
  tabs: InteractiveTabItem[];
  background?: "white" | "surface" | "soft";
}) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];

  const bgClass =
    background === "surface"
      ? "bg-[#EFF1F6]"
      : background === "soft"
        ? "bg-[#EBF7FA]"
        : "bg-white";

  if (!activeTab) return null;

  return (
    <section className={`w-full py-14 md:py-20 ${bgClass}`}>
      <div className="mx-auto max-w-[1100px] px-6">
        <div className="mx-auto max-w-[820px] text-center">
          <h2 className="font-poppins text-[28px] md:text-[38px] font-semibold leading-[1.2] text-[#2D376E]">
            {heading}
          </h2>
          <p className="mt-4 text-[15.5px] md:text-[17px] leading-[1.7] text-[#505050]">
            {description}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={heading}
          className="mt-9 flex flex-wrap justify-center gap-2.5"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`rounded-full px-5 py-2.5 font-poppins text-[14px] md:text-[15px] font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#00A0BC] text-white shadow-md"
                    : "bg-[#EFF1F6] text-[#2D376E] hover:bg-[#D9F1F5]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 rounded-[18px] border border-slate-200 bg-white p-7 md:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <h3 className="font-poppins text-[22px] md:text-[26px] font-semibold text-[#2D376E]">
                {activeTab.label}
              </h3>
              {activeTab.subtitle && (
                <p className="mt-1 text-[14.5px] font-medium text-[#00A0BC]">
                  {activeTab.subtitle}
                </p>
              )}
            </div>
            <Link
              href="/request-a-quote"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#2D376E] px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#00A0BC]"
            >
              Request Configuration Quote
            </Link>
          </div>

          <p className="mt-5 text-[15.5px] leading-[1.7] text-[#444444]">
            {activeTab.description}
          </p>

          {activeTab.highlights && activeTab.highlights.length > 0 && (
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {activeTab.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 rounded-[12px] bg-[#EBF7FA] p-4 text-[14px] leading-[1.5] text-[#2D376E]"
                >
                  <CheckIcon
                    size={16}
                    className="mt-0.5 shrink-0 text-[#00A0BC]"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function YouTubeVideoCard({
  heading,
  videoId,
  posterImage,
  caption,
}: {
  heading: string;
  videoId: string;
  posterImage: string;
  caption?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="w-full bg-[#EFF1F6] py-14 md:py-20">
      <div className="mx-auto max-w-[1000px] px-6 text-center">
        <h2 className="font-poppins text-[28px] md:text-[38px] font-semibold text-[#2D376E]">
          {heading}
        </h2>
        {caption && (
          <p className="mt-2.5 text-[15.5px] text-[#505050]">{caption}</p>
        )}

        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-[18px] bg-[#161e42] shadow-xl">
          {playing ? (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
              title={caption ?? heading}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play ${caption ?? heading} video`}
              className="group relative flex h-full w-full items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A0BC]"
            >
              <ResilientImage
                src={posterImage}
                alt={caption ?? heading}
                fill
                sizes="(max-width: 1024px) 100vw, 1000px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#0d1638]/35 transition-colors group-hover:bg-[#0d1638]/25"
              />
              <span className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#00A0BC] text-white shadow-2xl transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#2D376E]">
                <svg
                  width="32"
                  height="32"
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
      </div>
    </section>
  );
}

function renderSection(
  section: DetailSection,
  idx: number,
  product: ProductDetailPageData,
) {
  switch (section.type) {
    case "feature-grid": {
      const bgClass =
        section.background === "surface"
          ? "bg-[#EFF1F6]"
          : section.background === "soft"
            ? "bg-[#EBF7FA]"
            : section.background === "navy"
              ? "bg-[#2D376E] text-white"
              : "bg-white";
      const colsClass =
        section.columns === 4
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          : section.columns === 2
            ? "grid-cols-1 md:grid-cols-2"
            : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
      const isNavy = section.background === "navy";

      return (
        <section key={`${section.heading}-${idx}`} className={`w-full py-14 md:py-20 ${bgClass}`}>
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="mx-auto max-w-[820px] text-center">
              <h2
                className={`font-poppins text-[28px] md:text-[38px] font-semibold leading-[1.2] ${
                  isNavy ? "text-white" : "text-[#2D376E]"
                }`}
              >
                {section.heading}
              </h2>
              {section.subheading && (
                <p
                  className={`mt-4 text-[15px] md:text-[17px] leading-[1.7] ${
                    isNavy ? "text-white/85" : "text-[#505050]"
                  }`}
                >
                  {section.subheading}
                </p>
              )}
            </div>

            <div className={`mt-10 grid gap-7 ${colsClass}`}>
              {section.items.map((item) => (
                <article
                  key={item.title}
                  className={`flex flex-col overflow-hidden rounded-[15px] border transition-shadow duration-300 hover:shadow-lg ${
                    isNavy
                      ? "border-white/15 bg-white/10"
                      : "border-slate-100 bg-white shadow-sm"
                  }`}
                >
                  {(item.image || item.video) && (
                    <div className="p-3 pb-0">
                      <MediaFrame
                        image={item.image}
                        video={item.video}
                        alt={item.title}
                        poster={product.heroImage}
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <h3
                      className={`font-poppins text-[18px] md:text-[20px] font-semibold leading-[1.35] ${
                        isNavy ? "text-[#99D9E4]" : "text-[#00A0BC]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    {item.description && (
                      <p
                        className={`mt-2.5 text-[14.5px] leading-[1.65] ${
                          isNavy ? "text-white/90" : "text-[#505050]"
                        }`}
                      >
                        {item.description}
                      </p>
                    )}
                    {item.bullets && item.bullets.length > 0 && (
                      <ul className="mt-3 space-y-2 text-[14px] leading-[1.55] text-[#444444]">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <CheckIcon
                              size={15}
                              className="mt-0.5 shrink-0 text-[#00A0BC]"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      );
    }

    case "spotlight": {
      return (
        <section
          key={`${section.heading}-${idx}`}
          className="relative overflow-hidden bg-[#2D376E] py-14 md:py-20 text-white"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          >
            <polygon points="0,0 440,0 160,320 0,320" fill="#00A0BC" />
            <polygon points="1220,0 1440,0 1440,320 980,320" fill="#3C4D8F" />
          </svg>

          <div className="relative z-10 mx-auto max-w-[1200px] px-6 text-center">
            <h2 className="font-poppins text-[28px] sm:text-[34px] md:text-[44px] font-semibold leading-[1.2]">
              {section.heading}
            </h2>
            {section.subheading && (
              <p className="mx-auto mt-4 max-w-[780px] text-[15.5px] md:text-[18px] leading-[1.65] text-[#D9F1F5]">
                {section.subheading}
              </p>
            )}

            {section.useJadeHotspots ? (
              <JadeHotspots />
            ) : (
              section.image && (
                <div className="mx-auto mt-10 max-w-[960px] rounded-[18px] bg-white/95 p-4 md:p-6 shadow-2xl">
                  <div className="relative aspect-[16/9] w-full">
                    <ResilientImage
                      src={section.image}
                      alt={`${product.name} — ${section.heading}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 960px"
                      className="object-contain"
                    />
                  </div>
                </div>
              )
            )}

            {section.secondaryImage && (
              <div className="mx-auto mt-8 max-w-[960px] overflow-hidden rounded-[18px] bg-white/95 p-4 md:p-6 shadow-xl">
                <div className="relative aspect-[16/9] w-full">
                  <ResilientImage
                    src={section.secondaryImage}
                    alt={`${product.name} clinical perspective`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 960px"
                    className="object-contain"
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      );
    }

    case "media-row": {
      const bgClass =
        section.background === "surface"
          ? "bg-[#EFF1F6]"
          : section.background === "soft"
            ? "bg-[#EBF7FA]"
            : "bg-white";
      const mediaLeft = section.imagePosition === "left";

      return (
        <section key={`${section.heading}-${idx}`} className={`w-full py-14 md:py-20 ${bgClass}`}>
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div
                className={`lg:col-span-6 ${
                  mediaLeft ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <MediaFrame
                  image={section.image}
                  video={section.video}
                  alt={section.heading}
                  poster={product.heroImage}
                />
              </div>

              <div
                className={`lg:col-span-6 ${
                  mediaLeft ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <h2 className="font-poppins text-[26px] md:text-[34px] font-semibold leading-[1.25] text-[#2D376E]">
                  {section.heading}
                </h2>
                <p className="mt-4 text-[15.5px] md:text-[16.5px] leading-[1.75] text-[#444444]">
                  {section.description}
                </p>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-5 space-y-2.5 text-[15px] text-[#333333]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <CheckIcon
                          size={16}
                          className="mt-1 shrink-0 text-[#00A0BC]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.ctaLabel && section.ctaHref && (
                  <div className="mt-6">
                    <Link
                      href={section.ctaHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[#00A0BC] px-6 py-2.5 font-poppins text-[14.5px] font-medium text-white transition-colors hover:bg-[#2D376E]"
                    >
                      <span>{section.ctaLabel}</span>
                      <ChevronRightIcon size={16} />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "youtube-video":
      return (
        <YouTubeVideoCard
          key={`${section.heading}-${idx}`}
          heading={section.heading}
          videoId={section.videoId}
          posterImage={section.posterImage}
          caption={section.caption}
        />
      );

    case "detector-comparison":
      return (
        <section
          key={`${section.heading}-${idx}`}
          className="w-full bg-[#2D376E] py-16 md:py-20 text-white"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="mx-auto max-w-[780px] text-center">
              <h2 className="font-poppins text-[28px] md:text-[40px] font-semibold">
                {section.heading}
              </h2>
              {section.subheading && (
                <p className="mt-3 text-[15.5px] md:text-[17px] leading-[1.7] text-[#D9F1F5]">
                  {section.subheading}
                </p>
              )}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {section.cards.map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col rounded-[18px] bg-white p-6 md:p-8 text-[#1a1a1a] shadow-xl"
                >
                  <div className="relative aspect-[1024/493] w-full overflow-hidden rounded-[12px] bg-[#f4f7fb]">
                    <ResilientImage
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-contain p-2"
                    />
                  </div>
                  <h3 className="mt-6 font-poppins text-[20px] md:text-[23px] font-semibold text-[#2D376E]">
                    {card.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[14.5px] md:text-[15px] leading-[1.6] text-[#444444]">
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <CheckIcon
                          size={16}
                          className="mt-1 shrink-0 text-[#00A0BC]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case "system-types-tabs":
      return (
        <SystemTypesTabs
          key={`${section.heading}-${idx}`}
          heading={section.heading}
          description={section.description}
          tabs={section.tabs}
          background={section.background}
        />
      );

    case "comparison-gallery": {
      const bgClass =
        section.background === "surface"
          ? "bg-[#EFF1F6]"
          : section.background === "soft"
            ? "bg-[#EBF7FA]"
            : "bg-white";
      return (
        <section key={`${section.heading}-${idx}`} className={`w-full py-14 md:py-20 ${bgClass}`}>
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="mx-auto max-w-[820px] text-center">
              <h2 className="font-poppins text-[28px] md:text-[38px] font-semibold text-[#2D376E]">
                {section.heading}
              </h2>
              {section.description && (
                <p className="mt-3 text-[15.5px] md:text-[16.5px] leading-[1.7] text-[#505050]">
                  {section.description}
                </p>
              )}
            </div>

            <div className="mt-10 space-y-10">
              {section.groups.map((grp) => (
                <div
                  key={grp.title}
                  className="rounded-[18px] border border-slate-200 bg-white p-6 md:p-8 shadow-sm"
                >
                  <h3 className="font-poppins text-[21px] md:text-[24px] font-semibold text-[#00A0BC]">
                    {grp.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-[#505050]">
                    {grp.description}
                  </p>
                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {grp.images.map((imgSrc, imgIdx) => (
                      <div key={imgSrc} className="space-y-2">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#0e1529]">
                          <ResilientImage
                            src={imgSrc}
                            alt={
                              grp.labels?.[imgIdx] ??
                              `${grp.title} comparison ${imgIdx + 1}`
                            }
                            fill
                            sizes="(max-width: 768px) 100vw, 520px"
                            className="object-contain"
                          />
                        </div>
                        {grp.labels?.[imgIdx] && (
                          <p className="text-center text-[13.5px] font-semibold text-[#2D376E]">
                            {grp.labels[imgIdx]}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    case "specialty-showcase":
      return (
        <section key={`specialty-${idx}`} className="w-full bg-[#EFF1F6] py-14 md:py-20">
          <div className="mx-auto max-w-[1200px] px-6 space-y-16">
            {section.sections.map((spec) => (
              <div key={spec.title} className="space-y-8">
                <div className="grid grid-cols-1 items-center gap-8 rounded-[18px] bg-white p-6 md:p-8 shadow-sm lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <h2 className="font-poppins text-[26px] md:text-[32px] font-semibold text-[#2D376E]">
                      {spec.title}
                    </h2>
                    <p className="mt-3 text-[15.5px] leading-[1.7] text-[#505050]">
                      {spec.description}
                    </p>
                  </div>
                  <div className="lg:col-span-6">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[14px] bg-[#161e42]">
                      <ResilientImage
                        src={spec.bannerImage}
                        alt={spec.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 540px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {spec.cards.map((card) => (
                    <article
                      key={card.title}
                      className="flex flex-col overflow-hidden rounded-[15px] bg-white shadow-sm"
                    >
                      {card.image && (
                        <div className="relative aspect-[4/3] w-full bg-[#101628]">
                          <ResilientImage
                            src={card.image}
                            alt={card.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 380px"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="p-5">
                        <h3 className="font-poppins text-[18px] font-semibold text-[#00A0BC]">
                          {card.title}
                        </h3>
                        {card.description && (
                          <p className="mt-2 text-[14px] leading-[1.6] text-[#505050]">
                            {card.description}
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      );

    case "options-list": {
      const bgClass =
        section.background === "surface"
          ? "bg-[#EFF1F6]"
          : section.background === "soft"
            ? "bg-[#EBF7FA]"
            : "bg-white";
      return (
        <section key={`${section.heading}-${idx}`} className={`w-full py-14 md:py-20 ${bgClass}`}>
          <div className="mx-auto max-w-[1100px] px-6">
            <h2 className="font-poppins text-[26px] md:text-[34px] font-semibold text-[#2D376E]">
              {section.heading}
            </h2>
            {section.description && (
              <p className="mt-3 text-[15.5px] leading-[1.7] text-[#505050]">
                {section.description}
              </p>
            )}

            <ul className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {section.items.map((opt) => (
                <li
                  key={opt}
                  className="flex items-start gap-3 rounded-[12px] border border-slate-200/80 bg-white p-4 text-[14.5px] md:text-[15px] leading-[1.55] text-[#222222] shadow-2xs"
                >
                  <CheckIcon
                    size={17}
                    className="mt-0.5 shrink-0 text-[#00A0BC]"
                  />
                  <span>{opt}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    }
  }
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const relatedProducts = (product.relatedSlugs ?? [])
    .map((slug) => PRODUCT_PAGES[slug])
    .filter((item): item is ProductDetailPageData => Boolean(item));

  return (
    <div className="w-full bg-white">
      {/* Breadcrumb bar */}
      <nav
        aria-label="Product breadcrumb"
        className="mx-auto flex max-w-[1240px] items-center gap-2 px-6 pt-5 text-[13px] font-medium text-[#666666]"
      >
        <Link href="/products" className="hover:text-[#00A0BC] transition-colors">
          Products
        </Link>
        <ChevronRightIcon size={13} className="text-slate-400" />
        <Link
          href={product.breadcrumbCategory.href}
          className="hover:text-[#00A0BC] transition-colors"
        >
          {product.breadcrumbCategory.label}
        </Link>
        <ChevronRightIcon size={13} className="text-slate-400" />
        <span className="text-[#2D376E] font-semibold">{product.name}</span>
      </nav>

      {/* Top white hero split overlapping slanted teal/navy transition */}
      <section className="relative bg-white pt-6 md:pt-10">
        <div className="relative z-20 mx-auto max-w-[1240px] px-6 pb-8 md:pb-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              {product.logoImage ? (
                <div className="mb-3">
                  <ResilientImage
                    src={product.logoImage}
                    alt={product.name}
                    width={240}
                    height={64}
                    preload={true}
                    fallbackLabel={product.name}
                    className="h-[42px] md:h-[52px] w-auto object-contain"
                  />
                  <h1 className="sr-only">{product.name}</h1>
                </div>
              ) : (
                <h1 className="font-poppins text-[36px] sm:text-[44px] md:text-[52px] font-bold leading-[1.1] tracking-[-0.02em] text-[#1a1a1a]">
                  {product.name}
                </h1>
              )}

              <p className="font-poppins text-[18px] md:text-[22px] font-semibold text-[#333333]">
                {product.categoryLabel}
              </p>

              <h2 className="mt-4 font-poppins text-[26px] sm:text-[32px] md:text-[36px] font-semibold leading-[1.2] text-[#00A0BC]">
                {product.tagline}
              </h2>

              <p className="mt-4 text-[15.5px] md:text-[17px] leading-[1.7] text-[#444444]">
                {product.heroSummary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center justify-center rounded-full bg-[#00A0BC] px-7 py-3 font-poppins text-[14.5px] font-medium text-white shadow-sm transition-colors hover:bg-[#2D376E]"
                >
                  Request a Quote
                </Link>
                <Link
                  href={product.breadcrumbCategory.href}
                  className="inline-flex items-center justify-center rounded-full border border-[#2D376E]/25 px-6 py-3 font-poppins text-[14.5px] font-medium text-[#2D376E] transition-colors hover:border-[#00A0BC] hover:text-[#00A0BC]"
                >
                  View {product.breadcrumbCategory.label}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-white shadow-2xl ring-1 ring-black/5">
                <ResilientImage
                  src={product.heroImage}
                  alt={`${product.name} — ${product.categoryLabel}`}
                  fill
                  preload={true}
                  fallbackLabel={product.name}
                  sizes="(max-width: 1024px) 100vw, 700px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Slanted teal + navy transition matching live screenshot step_89_shot_1_raymo */}
        <div className="relative -mt-12 md:-mt-20 h-[76px] md:h-[120px] w-full overflow-hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <polygon points="0,30 620,75 0,120" fill="#00A0BC" />
            <polygon points="0,105 1440,0 1440,120 0,120" fill="#2D376E" />
          </svg>
        </div>
      </section>

      {/* Navy overview spotlight section */}
      <section className="w-full bg-[#2D376E] pb-16 pt-6 md:pb-24 md:pt-8 text-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-square max-w-[420px] w-full">
                <ResilientImage
                  src={product.overviewImage}
                  alt={`${product.name} studio cutout`}
                  fill
                  fallbackLabel={product.name}
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)]"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-poppins text-[28px] sm:text-[34px] md:text-[40px] font-semibold leading-[1.2] text-white">
                {product.overviewHeading}
              </h2>
              <div className="mt-5 space-y-4 text-[15.5px] md:text-[17px] leading-[1.75] text-white/90">
                {product.overviewParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product-specific content sections */}
      {product.sections.map((section, idx) =>
        renderSection(section, idx, product),
      )}

      {/* Related Systems + Quote CTA bar */}
      {relatedProducts.length > 0 && (
        <section className="w-full border-t border-slate-100 bg-white py-14 md:py-16">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <h2 className="font-poppins text-[26px] md:text-[32px] font-semibold text-[#2D376E]">
                  Explore Related DRGEM Solutions
                </h2>
                <p className="mt-1.5 text-[15px] text-[#505050]">
                  Discover complementary imaging systems and software from our lineup.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 font-poppins text-[14.5px] font-semibold text-[#00A0BC] hover:text-[#2D376E] transition-colors"
              >
                <span>View Complete Portfolio</span>
                <ChevronRightIcon size={16} />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[15px] border border-slate-100 bg-[#f9fbfd] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                    <ResilientImage
                      src={rel.heroImage}
                      alt={rel.name}
                      fill
                      fallbackLabel={rel.name}
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[12px] font-semibold uppercase tracking-wide text-[#00A0BC]">
                      {rel.categoryLabel}
                    </span>
                    <h3 className="mt-1 font-poppins text-[19px] font-semibold text-[#2D376E] group-hover:text-[#00A0BC] transition-colors">
                      {rel.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.6] text-[#505050]">
                      {rel.heroSummary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
