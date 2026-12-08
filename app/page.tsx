import type { Metadata } from "next";
import HeroCarousel from "@/components/home/HeroCarousel";
import ProductsGrid from "@/components/home/ProductsGrid";
import NewsCarousel from "@/components/home/NewsCarousel";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import { HERO_SLIDES, HOME_NEWS_POSTS } from "@/lib/data/home";

export const metadata: Metadata = {
  title: "Home - DRGEM",
  description:
    "DRGEM Corporation is a global leader in diagnostic X-ray, digital radiography, mobile imaging, and medical imaging software solutions.",
};

export default function HomePage() {
  return (
    <>
      <HeroCarousel slides={HERO_SLIDES} />
      <ProductsGrid />
      <NewsCarousel posts={HOME_NEWS_POSTS} />
      <WhyChooseSection />
    </>
  );
}
