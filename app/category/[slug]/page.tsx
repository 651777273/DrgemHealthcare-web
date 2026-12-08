import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsArchiveView } from "@/components/news/NewsArchiveView";
import {
  getAllNewsArticles,
  getNewsCategoryMeta,
  NEWS_CATEGORIES,
  type NewsCategorySlug,
} from "@/lib/data/news";

export function generateStaticParams() {
  return NEWS_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  "use cache";
  const { slug } = await params;
  const category = getNewsCategoryMeta(slug);
  if (!category) {
    return {
      title: "Category Not Found - DRGEM",
    };
  }

  return {
    title: `${category.name} Archives - DRGEM`,
    description: category.description,
  };
}

async function CategoryArchiveContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getNewsCategoryMeta(slug);

  if (!category) {
    notFound();
  }

  const filteredArticles = getAllNewsArticles().filter((article) =>
    article.categorySlugs.includes(category.slug as NewsCategorySlug)
  );

  return (
    <NewsArchiveView
      title={category.name}
      description={category.description}
      activeCategory={category.slug}
      articles={filteredArticles}
      paginationMode="client"
    />
  );
}

export default function CategoryArchivePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[540px] bg-[#EFF1F6] py-20 text-center text-[#505050]">
          Loading category news...
        </div>
      }
    >
      <CategoryArchiveContent params={params} />
    </Suspense>
  );
}
