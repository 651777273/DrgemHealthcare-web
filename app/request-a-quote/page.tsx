import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/company/PageHeroBanner";
import { QuoteForm } from "@/components/company/QuoteForm";
import { REQUEST_QUOTE_DATA } from "@/lib/data/company";

export const metadata: Metadata = {
  title: REQUEST_QUOTE_DATA.meta.title,
  description: REQUEST_QUOTE_DATA.meta.description,
};

export default function RequestAQuotePage() {
  return (
    <div className="bg-white">
      <PageHeroBanner
        title={REQUEST_QUOTE_DATA.hero.title}
        subtitle={REQUEST_QUOTE_DATA.hero.subtitle}
        imageSrc={REQUEST_QUOTE_DATA.hero.image}
        imageAlt={REQUEST_QUOTE_DATA.hero.imageAlt}
      />

      <section className="mx-auto max-w-[780px] px-6 pb-20 pt-8 md:pb-28 md:pt-12">
        <p className="mb-10 text-center text-[17px] md:text-[19px] font-medium text-[#333333]">
          {REQUEST_QUOTE_DATA.formIntro}
        </p>

        <QuoteForm />
      </section>
    </div>
  );
}
