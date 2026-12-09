import type { Metadata } from "next";
import Link from "next/link";
import { ResilientImage } from "@/components/ui/ResilientImage";
import { PageHeroBanner } from "@/components/company/PageHeroBanner";
import {
  AboutVideoPlayer,
  HistoryTimelineSlider,
} from "@/components/company/HistoryTimelineSlider";
import { ABOUT_US_DATA } from "@/lib/data/company";

export const metadata: Metadata = {
  title: ABOUT_US_DATA.meta.title,
  description: ABOUT_US_DATA.meta.description,
};

export default function AboutUsPage() {
  return (
    <div className="bg-white">
      <PageHeroBanner
        title={ABOUT_US_DATA.hero.title}
        subtitle={ABOUT_US_DATA.hero.subtitle}
        imageSrc={ABOUT_US_DATA.hero.image}
        imageAlt={ABOUT_US_DATA.hero.imageAlt}
      />

      {/* Fullscreen-style X-ray specialist showcase */}
      <section className="relative flex min-h-[540px] md:min-h-[620px] w-full items-center overflow-hidden bg-[#1D274D]">
        <ResilientImage
          src={ABOUT_US_DATA.overview.backgroundImage}
          alt="DRGEM ceiling-suspended diagnostic X-ray system in hospital room"
          fill
          sizes="100vw"
          fallbackMode="banner"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111936]/90 via-[#1b2752]/70 to-[#1b2752]/25" />

        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 py-20 md:py-28">
          <div className="max-w-[650px]">
            <h2 className="font-poppins text-[32px] sm:text-[42px] md:text-[50px] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
              {ABOUT_US_DATA.overview.heading}
            </h2>
            <p className="mt-6 text-[16px] md:text-[18px] leading-[1.75] text-white/90">
              {ABOUT_US_DATA.overview.body}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ABOUT_US_DATA.overview.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="rounded-[12px] border border-white/20 bg-white/10 px-4 py-4 backdrop-blur-xs"
                >
                  <p className="text-[12px] font-medium uppercase tracking-wider text-[#99D9E4]">
                    {pillar.label}
                  </p>
                  <p className="mt-1 font-poppins text-[15px] font-semibold text-white">
                    {pillar.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated to Customer Satisfaction */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[15px] shadow-md bg-[#EFF1F6]">
              <ResilientImage
                src={ABOUT_US_DATA.satisfaction.image}
                alt={ABOUT_US_DATA.satisfaction.imageAlt}
                width={760}
                height={520}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#EBF7FA] px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#00A0BC]">
              {ABOUT_US_DATA.satisfaction.tagline}
            </span>
            <h2 className="mt-4 font-poppins text-[30px] md:text-[42px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#2D376E]">
              {ABOUT_US_DATA.satisfaction.heading}
            </h2>
            <p className="mt-5 text-[16px] md:text-[18px] leading-[1.75] text-[#505050]">
              {ABOUT_US_DATA.satisfaction.body}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/our-commitment"
                className="inline-flex items-center justify-center rounded-full bg-[#2D376E] px-7 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#00A0BC]"
              >
                Explore Our Commitment
              </Link>
              <Link
                href="/technical-support"
                className="inline-flex items-center justify-center rounded-full border border-[#2D376E]/25 px-7 py-3 text-[15px] font-semibold text-[#2D376E] transition-colors hover:border-[#00A0BC] hover:text-[#00A0BC]"
              >
                Technical Support
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DRGEM History interactive 2-slide timeline */}
      <section className="w-full bg-[#EFF1F6] py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-[820px]">
            <h2 className="font-poppins text-[32px] md:text-[46px] font-semibold leading-[1.15] tracking-[-0.02em] text-black">
              {ABOUT_US_DATA.history.heading}
            </h2>
            <p className="mt-4 text-[16px] md:text-[18px] leading-[1.7] text-[#505050]">
              {ABOUT_US_DATA.history.intro}
            </p>
          </div>

          <HistoryTimelineSlider slides={ABOUT_US_DATA.history.slides} />
        </div>
      </section>

      {/* Global Company + Clickable YouTube Video */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-[840px] text-center">
          <h2 className="font-poppins text-[32px] md:text-[46px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#2D376E]">
            {ABOUT_US_DATA.globalVideo.heading}
          </h2>
          <p className="mt-4 text-[16px] md:text-[18px] leading-[1.7] text-[#505050]">
            {ABOUT_US_DATA.globalVideo.body}
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-[960px]">
          <AboutVideoPlayer
            thumbnailImage={ABOUT_US_DATA.globalVideo.thumbnailImage}
            thumbnailAlt={ABOUT_US_DATA.globalVideo.thumbnailAlt}
            youtubeId={ABOUT_US_DATA.globalVideo.youtubeId}
            youtubeTitle={ABOUT_US_DATA.globalVideo.youtubeTitle}
          />
        </div>
      </section>
    </div>
  );
}
