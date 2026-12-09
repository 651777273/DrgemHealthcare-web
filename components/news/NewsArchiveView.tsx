"use client";

import { useState } from "react";
import Link from "next/link";
import { ResilientImage } from "@/components/ui/ResilientImage";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
} from "@/components/ui/Icons";
import type {
  NewsArticleDetail,
  NewsCategorySlug,
} from "@/lib/data/news";
import {
  NEWS_ARCHIVE_BANNER,
  NEWS_CATEGORIES,
  NEWS_PAGE_SIZE,
} from "@/lib/data/news";

interface NewsArchiveViewProps {
  title?: string;
  eyebrow?: string;
  description?: string;
  activeCategory?: NewsCategorySlug | "all";
  articles: NewsArticleDetail[];
  currentPage?: number;
  totalPages?: number;
  paginationMode?: "route" | "client";
}

function getPageHref(page: number): string {
  return page <= 1 ? "/news" : `/news/page/${page}`;
}

export function NewsArchiveView({
  title = NEWS_ARCHIVE_BANNER.title,
  eyebrow = NEWS_ARCHIVE_BANNER.eyebrow,
  description,
  activeCategory = "all",
  articles,
  currentPage = 1,
  totalPages = 1,
  paginationMode = "route",
}: NewsArchiveViewProps) {
  const [clientPage, setClientPage] = useState(1);

  const effectiveTotalPages =
    paginationMode === "client"
      ? Math.max(1, Math.ceil(articles.length / NEWS_PAGE_SIZE))
      : totalPages;

  const effectivePage =
    paginationMode === "client"
      ? Math.min(Math.max(1, clientPage), effectiveTotalPages)
      : currentPage;

  const displayedArticles =
    paginationMode === "client"
      ? articles.slice(
          (effectivePage - 1) * NEWS_PAGE_SIZE,
          effectivePage * NEWS_PAGE_SIZE
        )
      : articles;

  const handleClientPageChange = (page: number) => {
    setClientPage(page);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 320, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#EFF1F6]">
      {/* Dark overlay photo banner matching DRGEM News header */}
      <section className="relative flex min-h-[260px] md:min-h-[340px] w-full items-center overflow-hidden bg-[#1D274D]">
        <ResilientImage
          src={NEWS_ARCHIVE_BANNER.backgroundImage}
          alt="DRGEM Newsroom and Global Updates"
          fill
          sizes="100vw"
          preload={true}
          fallbackMode="banner"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#131b38]/85 via-[#222f5e]/75 to-[#131b38]/60" />

        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 py-16 md:py-20">
          <p className="text-[16px] md:text-[20px] font-normal text-white/95">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-poppins text-[42px] sm:text-[50px] md:text-[58px] font-bold leading-[1.08] tracking-[-0.02em] text-white">
            {title}
          </h1>
          {description ? (
            <p className="mt-3 max-w-[660px] text-[15px] md:text-[17px] leading-[1.6] text-white/85">
              {description}
            </p>
          ) : null}
        </div>
      </section>

      {/* Category Filter Tabs & Articles Grid */}
      <section className="mx-auto max-w-[1200px] px-6 py-12 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2D376E]/10 pb-6">
          <nav
            aria-label="News category filters"
            className="flex flex-wrap gap-2.5"
          >
            <Link
              href="/news"
              className={`rounded-full px-5 py-2 text-[14px] font-semibold transition-colors ${
                activeCategory === "all"
                  ? "bg-[#2D376E] text-white shadow-xs"
                  : "bg-white text-[#2D376E] hover:bg-[#D9F1F5]"
              }`}
            >
              All News
            </Link>
            {NEWS_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.slug;
              return (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  className={`rounded-full px-5 py-2 text-[14px] font-semibold transition-colors ${
                    isActive
                      ? "bg-[#2D376E] text-white shadow-xs"
                      : "bg-white text-[#2D376E] hover:bg-[#D9F1F5]"
                  }`}
                >
                  {category.name}
                </Link>
              );
            })}
          </nav>

          <p className="text-[13.5px] font-medium text-[#505050]">
            Showing page {effectivePage} of {effectiveTotalPages}
          </p>
        </div>

        {/* 3-Column Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
          {displayedArticles.map((article) => (
            <article
              key={article.slug}
              className="flex h-full flex-col overflow-hidden rounded-[15px] bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <Link
                href={`/${article.slug}`}
                className="group block p-5 pb-0"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[12px] bg-slate-100">
                  <ResilientImage
                    src={article.thumbnail}
                    alt={article.title}
                    fill
                    fallbackLabel={article.title}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-6 pt-5">
                <div className="mb-2.5 flex flex-wrap gap-1.5">
                  {article.categories.map((catName, idx) => (
                    <Link
                      key={catName}
                      href={`/category/${article.categorySlugs[idx] ?? "drgem-news"}`}
                      className="rounded-full bg-[#EBF7FA] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#00869E] transition-colors hover:bg-[#D9F1F5]"
                    >
                      {catName}
                    </Link>
                  ))}
                </div>

                <h2 className="font-poppins text-[19px] md:text-[20px] font-bold leading-[1.35] text-black line-clamp-2">
                  <Link
                    href={`/${article.slug}`}
                    className="transition-colors duration-200 hover:text-[#00A0BC]"
                  >
                    {article.title}
                  </Link>
                </h2>

                <time
                  dateTime={article.publishedAt}
                  className="mt-2.5 block text-[14px] font-bold text-black"
                >
                  {article.date}
                </time>

                <p className="mt-3 flex-1 text-[14.5px] leading-[1.6] text-[#505050] line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="mt-5 flex justify-end">
                  <Link
                    href={`/${article.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#00A0BC] px-5 py-2 font-poppins text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#2D376E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A0BC]"
                  >
                    <span>Read more</span>
                    <SearchIcon size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Bar */}
        {effectiveTotalPages > 1 ? (
          <nav
            aria-label="News pagination"
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
          >
            {paginationMode === "route" ? (
              <>
                {effectivePage > 1 ? (
                  <Link
                    href={getPageHref(effectivePage - 1)}
                    className="inline-flex h-10 items-center gap-1 rounded-full bg-white px-4 text-[14px] font-semibold text-[#2D376E] shadow-xs transition-colors hover:bg-[#00A0BC] hover:text-white"
                  >
                    <ChevronLeftIcon size={16} />
                    <span>Prev</span>
                  </Link>
                ) : null}

                {Array.from(
                  { length: effectiveTotalPages },
                  (_, i) => i + 1
                ).map((page) => {
                  const isCurrent = page === effectivePage;
                  return (
                    <Link
                      key={page}
                      href={getPageHref(page)}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-semibold transition-colors ${
                        isCurrent
                          ? "bg-[#2D376E] text-white shadow-sm"
                          : "bg-white text-[#2D376E] shadow-xs hover:bg-[#D9F1F5]"
                      }`}
                    >
                      {page}
                    </Link>
                  );
                })}

                {effectivePage < effectiveTotalPages ? (
                  <Link
                    href={getPageHref(effectivePage + 1)}
                    className="inline-flex h-10 items-center gap-1 rounded-full bg-white px-4 text-[14px] font-semibold text-[#2D376E] shadow-xs transition-colors hover:bg-[#00A0BC] hover:text-white"
                  >
                    <span>Next</span>
                    <ChevronRightIcon size={16} />
                  </Link>
                ) : null}
              </>
            ) : (
              <>
                {effectivePage > 1 ? (
                  <button
                    type="button"
                    onClick={() => handleClientPageChange(effectivePage - 1)}
                    className="inline-flex h-10 items-center gap-1 rounded-full bg-white px-4 text-[14px] font-semibold text-[#2D376E] shadow-xs transition-colors hover:bg-[#00A0BC] hover:text-white cursor-pointer"
                  >
                    <ChevronLeftIcon size={16} />
                    <span>Prev</span>
                  </button>
                ) : null}

                {Array.from(
                  { length: effectiveTotalPages },
                  (_, i) => i + 1
                ).map((page) => {
                  const isCurrent = page === effectivePage;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handleClientPageChange(page)}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-semibold transition-colors cursor-pointer ${
                        isCurrent
                          ? "bg-[#2D376E] text-white shadow-sm"
                          : "bg-white text-[#2D376E] shadow-xs hover:bg-[#D9F1F5]"
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}

                {effectivePage < effectiveTotalPages ? (
                  <button
                    type="button"
                    onClick={() => handleClientPageChange(effectivePage + 1)}
                    className="inline-flex h-10 items-center gap-1 rounded-full bg-white px-4 text-[14px] font-semibold text-[#2D376E] shadow-xs transition-colors hover:bg-[#00A0BC] hover:text-white cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRightIcon size={16} />
                  </button>
                ) : null}
              </>
            )}
          </nav>
        ) : null}
      </section>
    </div>
  );
}
