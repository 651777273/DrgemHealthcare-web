import Link from "next/link";
import { ResilientImage } from "@/components/ui/ResilientImage";
import { FOOTER_CTA_CONFIG } from "@/lib/data/navigation";

export function FooterCta() {
  return (
    <section
      aria-labelledby="footer-cta-heading"
      className="relative flex min-h-[340px] md:min-h-[398px] w-full items-center overflow-hidden bg-[#EBF7FA]"
    >
      <ResilientImage
        src={FOOTER_CTA_CONFIG.backgroundImage}
        alt=""
        fill
        sizes="100vw"
        fallbackMode="banner"
        className="object-cover object-center"
      />

      {/* Subtle left readability tint on mobile only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EBF7FA]/75 via-[#EBF7FA]/25 to-transparent md:from-transparent md:via-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-start px-6 py-16 text-left">
        <h2
          id="footer-cta-heading"
          className="font-poppins text-[30px] sm:text-[36px] md:text-[42px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#2D376E]"
        >
          {FOOTER_CTA_CONFIG.heading}
        </h2>
        <p className="mt-4 max-w-[540px] text-[15px] md:text-[18px] font-normal leading-[1.65] text-[#3C4D8F]">
          {FOOTER_CTA_CONFIG.subtitle}
        </p>
        <Link
          href={FOOTER_CTA_CONFIG.buttonHref}
          className="mt-8 inline-flex items-center justify-center rounded-[50px] bg-white px-9 py-3.5 text-[15.5px] md:text-[16px] font-bold text-[#2D376E] shadow-md transition-all duration-200 hover:bg-[#00A0BC] hover:text-white hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A0BC]"
        >
          {FOOTER_CTA_CONFIG.buttonLabel}
        </Link>
      </div>
    </section>
  );
}
