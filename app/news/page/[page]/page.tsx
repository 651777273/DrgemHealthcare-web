import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsArchiveView } from "@/components/news/NewsArchiveView";
import {
  getAllNewsArticles,
  getPaginatedNews,
  NEWS_PAGE_SIZE,
} from "@/lib/data/news";

export function generateStaticParams() {
  const totalPages = Math.max(
    1,
    Math.ceil(getAllNewsArticles().length / NEWS_PAGE_SIZE)
  );
  return Array.from({ length: totalPages }, (_, index) => ({
    page: String(index + 1),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  "use cache";
  const { page } = await params;
  const pageNum = Number(page);
  const label = Number.isInteger(pageNum) && pageNum > 1 ? ` - Page ${pageNum}` : "";
  return {
    title: `News${label} - DRGEM`,
    description:
      "Browse DRGEM Healthcare's archived news articles, international trade show coverage, and product announcements.",
  };
}

async function NewsPageContent({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const parsedPage = Number(page);
  const allNews = getAllNewsArticles();
  const totalPages = Math.max(1, Math.ceil(allNews.length / NEWS_PAGE_SIZE));

  if (!Number.isInteger(parsedPage) || parsedPage < 1 || parsedPage > totalPages) {
    notFound();
  }

  const paginated = getPaginatedNews(allNews, parsedPage);

  return (
    <NewsArchiveView
      activeCategory="all"
      articles={paginated.articles}
      currentPage={paginated.currentPage}
      totalPages={paginated.totalPages}
      paginationMode="route"
    />
  );
}

export default function NewsPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[540px] bg-[#EFF1F6] py-20 text-center text-[#505050]">
          Loading news archive...
        </div>
      }
    >
      <NewsPageContent params={params} />
    </Suspense>
  );
}
