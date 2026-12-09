import type { Metadata } from "next";
import Link from "next/link";
import { ResilientImage } from "@/components/ui/ResilientImage";
import { PageHeroBanner } from "@/components/company/PageHeroBanner";
import { OUR_COMMITMENT_DATA } from "@/lib/data/company";

export const metadata: Metadata = {
  title: OUR_COMMITMENT_DATA.meta.title,
  description: OUR_COMMITMENT_DATA.meta.description,
};

export default function OurCommitmentPage() {
  return (
    <div className="bg-white">
      <PageHeroBanner
        title={OUR_COMMITMENT_DATA.hero.title}
        subtitle={OUR_COMMITMENT_DATA.hero.subtitle}
        imageSrc={OUR_COMMITMENT_DATA.hero.image}
        imageAlt={OUR_COMMITMENT_DATA.hero.imageAlt}
      />

      {/* Our Mission */}
      <section className="w-full bg-[#EBF7FA]/55 py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[15px] shadow-md bg-white">
                <ResilientImage
                  src={OUR_COMMITMENT_DATA.mission.image}
                  alt={OUR_COMMITMENT_DATA.mission.imageAlt}
                  width={760}
                  height={520}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#D9F1F5] px-4 py-1 text-[13px] font-semibold uppercase tracking-wider text-[#2D376E]">
                Customer First
              </span>
              <h2 className="mt-4 font-poppins text-[32px] md:text-[44px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#2D376E]">
                {OUR_COMMITMENT_DATA.mission.heading}
              </h2>
              <p className="mt-5 text-[16px] md:text-[18px] leading-[1.75] text-[#505050]">
                {OUR_COMMITMENT_DATA.mission.body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <span className="inline-block rounded-full bg-[#EFF1F6] px-4 py-1 text-[13px] font-semibold uppercase tracking-wider text-[#00A0BC]">
              Global Leadership
            </span>
            <h2 className="mt-4 font-poppins text-[32px] md:text-[44px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#2D376E]">
              {OUR_COMMITMENT_DATA.vision.heading}
            </h2>
            <p className="mt-5 text-[18px] md:text-[22px] font-medium leading-[1.6] text-[#1a1a1a]">
              {OUR_COMMITMENT_DATA.vision.body}
            </p>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="overflow-hidden rounded-[15px] shadow-md bg-[#EFF1F6]">
              <ResilientImage
                src={OUR_COMMITMENT_DATA.vision.image}
                alt={OUR_COMMITMENT_DATA.vision.imageAlt}
                width={760}
                height={520}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values: Integrity, Challenge, Delight */}
      <section className="w-full bg-[#EFF1F6] py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center">
            <h2 className="font-poppins text-[32px] md:text-[46px] font-semibold leading-[1.15] tracking-[-0.02em] text-black">
              {OUR_COMMITMENT_DATA.coreValuesHeading}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {OUR_COMMITMENT_DATA.coreValues.map((value) => (
              <article
                key={value.id}
                className="flex flex-col overflow-hidden rounded-[15px] bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-t-4 border-[#00A0BC] bg-slate-100">
                  <ResilientImage
                    src={value.image}
                    alt={value.alt}
                    fill
                    fallbackLabel={value.title}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-poppins text-[24px] font-semibold text-[#2D376E]">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#505050]">
                    {value.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Governance & Compliance strip */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[15px] bg-[#2D376E] p-8 text-white md:flex-row md:items-center md:p-10">
            <div className="max-w-[680px]">
              <h3 className="font-poppins text-[22px] md:text-[26px] font-semibold">
                Transparency, Ethics &amp; Compliance
              </h3>
              <p className="mt-2 text-[15px] leading-[1.65] text-white/85">
                DRGEM upholds transparent governance, environmental compliance,
                workplace safety, and data protection across all global
                operations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/ethics"
                className="rounded-full bg-[#00A0BC] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-white hover:text-[#2D376E]"
              >
                Code of Ethics
              </Link>
              <Link
                href="/privacy-policy"
                className="rounded-full border border-white/30 px-6 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-white hover:text-[#2D376E]"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
