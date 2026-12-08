import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsArticleView } from "@/components/news/NewsArticleView";
import {
  getAllNewsArticles,
  getNewsArticleBySlug,
  getRelatedNewsArticles,
} from "@/lib/data/news";

export function generateStaticParams() {
  return getAllNewsArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  "use cache";
  const { slug } = await params;
  const article = getNewsArticleBySlug(slug);

  if (!article) {
    return {
      title: "Page Not Found - DRGEM",
    };
  }

  return {
    title: `${article.title} - DRGEM`,
    description: article.metaDescription,
  };
}

async function NewsArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getNewsArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedNewsArticles(article, 3);

  return <NewsArticleView article={article} relatedArticles={relatedArticles} />;
}

export default function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[600px] bg-white py-24 text-center text-[#505050]">
          Loading article...
        </div>
      }
    >
      <NewsArticleContent params={params} />
    </Suspense>
  );
}
