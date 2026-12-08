import type { Metadata } from "next";
import { NewsArchiveView } from "@/components/news/NewsArchiveView";
import { getAllNewsArticles, getPaginatedNews } from "@/lib/data/news";

export const metadata: Metadata = {
  title: "News - DRGEM",
  description:
    "Stay informed with DRGEM's recent updates on international medical imaging exhibitions, new digital X-ray systems, and company milestones.",
};

export default function NewsPage() {
  const { articles, currentPage, totalPages } = getPaginatedNews(
    getAllNewsArticles(),
    1
  );

  return (
    <NewsArchiveView
      activeCategory="all"
      articles={articles}
      currentPage={currentPage}
      totalPages={totalPages}
      paginationMode="route"
    />
  );
}
