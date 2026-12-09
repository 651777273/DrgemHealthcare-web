import Link from "next/link";
import { ResilientImage } from "@/components/ui/ResilientImage";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ExternalLinkIcon,
  SearchIcon,
} from "@/components/ui/Icons";
import { mediaUrl } from "@/lib/media";
import type { NewsArticleDetail } from "@/lib/data/news";

interface NewsArticleViewProps {
  article: NewsArticleDetail;
  relatedArticles: NewsArticleDetail[];
}

export function NewsArticleView({
  article,
  relatedArticles,
}: NewsArticleViewProps) {
  return (
    <div className="bg-white">
      {/* Top diagonal accent bar connecting cleanly with sticky header */}
      <div className="h-[10px] w-full bg-gradient-to-r from-[#2D376E] via-[#3C4D8F] to-[#00A0BC]" />

      {/* Centered Article Header */}
      <article className="mx-auto max-w-[920px] px-6 pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2D376E] transition-colors hover:text-[#00A0BC]"
          >
            <ChevronLeftIcon size={16} />
            <span>Back to All News</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {article.categories.map((catName, idx) => (
              <Link
                key={catName}
                href={`/category/${article.categorySlugs[idx] ?? "drgem-news"}`}
                className="rounded-full bg-[#D9F1F5] px-3.5 py-1 text-[12.5px] font-semibold text-[#2D376E] transition-colors hover:bg-[#00A0BC] hover:text-white"
              >
                {catName}
              </Link>
            ))}
          </div>
        </div>

        <header className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#505050]">
            <CalendarIcon size={15} className="text-[#00A0BC]" />
            <time dateTime={article.publishedAt}>{article.date}</time>
          </div>

          <h1 className="mt-4 font-poppins text-[30px] sm:text-[38px] md:text-[44px] font-bold leading-[1.18] tracking-[-0.02em] text-[#1a1a1a]">
            {article.title}
          </h1>

          {article.subtitle ? (
            <p className="mx-auto mt-3 max-w-[700px] text-[17px] md:text-[20px] font-medium text-[#00A0BC]">
              {article.subtitle}
            </p>
          ) : null}
        </header>

        {/* Featured Image */}
        <div className="mt-9 overflow-hidden rounded-[15px] bg-slate-100 shadow-sm">
          <ResilientImage
            src={mediaUrl(article.coverImage)}
            alt={article.title}
            width={1024}
            height={712}
            preload={true}
            fallbackLabel={article.title}
            className="h-auto w-full object-cover"
          />
        </div>

        {/* Embedded MP4 Feature Video when present */}
        {article.videoUrl ? (
          <div className="mt-8 overflow-hidden rounded-[15px] bg-[#161e3c] shadow-md">
            <video
              src={mediaUrl(article.videoUrl)}
              autoPlay
              muted
              loop
              playsInline
              controls
              className="h-auto w-full"
            />
          </div>
        ) : null}

        {/* Article Body Sections */}
        <div className="mx-auto mt-10 max-w-[800px] space-y-10">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              {section.heading ? (
                <h2 className="font-poppins text-[22px] md:text-[26px] font-semibold leading-[1.3] text-[#2D376E]">
                  {section.heading}
                </h2>
              ) : null}

              <div className="space-y-4 text-[16px] md:text-[17px] leading-[1.8] text-[#333333]">
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>

              {section.image ? (
                <div className="pt-2">
                  <div className="overflow-hidden rounded-[15px] bg-slate-100 shadow-xs">
                    <ResilientImage
                      src={section.image}
                      alt={section.heading ?? article.title}
                      width={1024}
                      height={680}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>
              ) : null}
            </section>
          ))}

          {/* Before / After Image Comparisons (e.g. ANR™) */}
          {article.comparisonPairs && article.comparisonPairs.length > 0 ? (
            <div className="space-y-8 pt-2">
              {article.comparisonPairs.map((pair) => (
                <div
                  key={pair.title}
                  className="rounded-[15px] border border-slate-200 bg-[#EFF1F6]/65 p-5 md:p-6"
                >
                  <h3 className="font-poppins text-[19px] md:text-[21px] font-semibold text-[#2D376E]">
                    {pair.title}
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <figure className="overflow-hidden rounded-[12px] bg-[#10162b]">
                      <ResilientImage
                        src={pair.withImage}
                        alt={`${pair.title} - ${pair.withLabel}`}
                        width={760}
                        height={600}
                        className="h-auto w-full object-cover"
                      />
                      <figcaption className="bg-[#00A0BC] px-3 py-1.5 text-center text-[13px] font-semibold text-white">
                        {pair.withLabel}
                      </figcaption>
                    </figure>
                    <figure className="overflow-hidden rounded-[12px] bg-[#10162b]">
                      <ResilientImage
                        src={pair.withoutImage}
                        alt={`${pair.title} - ${pair.withoutLabel}`}
                        width={760}
                        height={600}
                        className="h-auto w-full object-cover"
                      />
                      <figcaption className="bg-[#2D376E] px-3 py-1.5 text-center text-[13px] font-semibold text-white">
                        {pair.withoutLabel}
                      </figcaption>
                    </figure>
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {/* Data Tables (e.g. H1 2026 Financial Summary) */}
          {article.tables && article.tables.length > 0 ? (
            <div className="space-y-6 pt-2">
              {article.tables.map((table, tIdx) => (
                <div
                  key={tIdx}
                  className="overflow-hidden rounded-[15px] border border-slate-200 bg-white shadow-xs"
                >
                  {table.caption ? (
                    <div className="border-b border-slate-200 bg-[#EBF7FA] px-5 py-3 text-[14px] font-semibold text-[#2D376E]">
                      {table.caption}
                    </div>
                  ) : null}
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-[14.5px]">
                      <thead>
                        <tr className="bg-[#2D376E] text-white">
                          {table.headers.map((header) => (
                            <th
                              key={header}
                              className="px-5 py-3 font-poppins font-semibold"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={
                              rIdx % 2 === 1 ? "bg-[#EFF1F6]/50" : "bg-white"
                            }
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-5 py-3 ${
                                  cIdx === 0
                                    ? "font-semibold text-[#1a1a1a]"
                                    : cIdx === row.length - 1
                                      ? "font-semibold text-[#00869E]"
                                      : "text-[#333333]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {/* Compatibility / Spec Callouts */}
          {article.specs && article.specs.length > 0 ? (
            <div className="rounded-[15px] border border-slate-200 bg-[#EFF1F6] p-6 md:p-8">
              <h3 className="font-poppins text-[20px] font-semibold text-[#2D376E]">
                Specifications
              </h3>
              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {article.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-[12px] bg-white p-4 shadow-2xs"
                  >
                    <dt className="text-[12.5px] font-semibold uppercase tracking-wider text-[#00A0BC]">
                      {spec.label}
                    </dt>
                    <dd className="mt-1.5 text-[14.5px] font-medium leading-[1.6] text-[#1a1a1a]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {/* Exhibition Details Card */}
          {article.eventDetails && article.eventDetails.length > 0 ? (
            <div className="rounded-[15px] border border-[#00A0BC]/25 bg-[#EBF7FA] p-6 md:p-8">
              <h3 className="font-poppins text-[20px] font-semibold text-[#2D376E]">
                Exhibition Details
              </h3>
              <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {article.eventDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="rounded-[10px] bg-white p-4 shadow-2xs"
                  >
                    <dt className="text-[12px] font-semibold uppercase tracking-wider text-[#00A0BC]">
                      {detail.label}
                    </dt>
                    <dd className="mt-1 text-[14.5px] font-semibold text-[#1a1a1a]">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {/* Gallery Images */}
          {article.galleryImages && article.galleryImages.length > 0 ? (
            <div className="space-y-4 pt-2">
              <h3 className="font-poppins text-[20px] font-semibold text-[#2D376E]">
                Event &amp; Product Gallery
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {article.galleryImages.map((imgSrc, gIdx) => (
                  <div
                    key={imgSrc}
                    className="overflow-hidden rounded-[12px] bg-slate-100 shadow-xs"
                  >
                    <ResilientImage
                      src={imgSrc}
                      alt={`${article.title} gallery image ${gIdx + 1}`}
                      width={800}
                      height={600}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* External Reference Links */}
          {article.externalLinks && article.externalLinks.length > 0 ? (
            <div className="flex flex-wrap gap-3 pt-2">
              {article.externalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2D376E] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#00A0BC]"
                >
                  <span>{link.label}</span>
                  <ExternalLinkIcon size={14} />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </article>

      {/* Related Posts */}
      {relatedArticles.length > 0 ? (
        <section
          aria-labelledby="related-posts-heading"
          className="w-full bg-[#EFF1F6] py-16 md:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <h2
              id="related-posts-heading"
              className="font-poppins text-[28px] md:text-[36px] font-semibold text-black"
            >
              Related Posts
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((related) => (
                <article
                  key={related.slug}
                  className="flex h-full flex-col overflow-hidden rounded-[15px] bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
                >
                  <Link
                    href={`/${related.slug}`}
                    className="group block p-5 pb-0"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-[12px] bg-slate-100">
                      <ResilientImage
                        src={related.thumbnail}
                        alt={related.title}
                        fill
                        fallbackLabel={related.title}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col p-6 pt-5">
                    <h3 className="font-poppins text-[19px] font-bold leading-[1.35] text-black line-clamp-2">
                      <Link
                        href={`/${related.slug}`}
                        className="transition-colors hover:text-[#00A0BC]"
                      >
                        {related.title}
                      </Link>
                    </h3>
                    <time
                      dateTime={related.publishedAt}
                      className="mt-2 block text-[13.5px] font-bold text-black"
                    >
                      {related.date}
                    </time>
                    <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-[#505050] line-clamp-3">
                      {related.excerpt}
                    </p>
                    <div className="mt-5 flex justify-end">
                      <Link
                        href={`/${related.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#00A0BC] px-5 py-2 font-poppins text-[13.5px] font-medium text-white transition-colors hover:bg-[#2D376E]"
                      >
                        <span>Read more</span>
                        <SearchIcon size={13} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
