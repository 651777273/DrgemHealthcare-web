import type { Metadata } from "next";
import Link from "next/link";
import { PageHeroBanner } from "@/components/company/PageHeroBanner";
import {
  CalendarIcon,
  ExternalLinkIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import { UPCOMING_EVENTS_DATA } from "@/lib/data/company";

export const metadata: Metadata = {
  title: UPCOMING_EVENTS_DATA.meta.title,
  description: UPCOMING_EVENTS_DATA.meta.description,
};

export default function UpcomingEventsPage() {
  return (
    <div className="bg-white">
      <PageHeroBanner
        title={UPCOMING_EVENTS_DATA.hero.title}
        subtitle={UPCOMING_EVENTS_DATA.hero.subtitle}
        imageSrc={UPCOMING_EVENTS_DATA.hero.image}
        imageAlt={UPCOMING_EVENTS_DATA.hero.imageAlt}
      />

      {/* Upcoming Events & Key Dates + Embedded Google Calendar */}
      <section className="w-full bg-[#EBF7FA]/55 py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[720px]">
              <h2 className="font-poppins text-[30px] md:text-[42px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#2D376E]">
                {UPCOMING_EVENTS_DATA.calendarSection.heading}
              </h2>
              <p className="mt-3 text-[16px] md:text-[18px] leading-[1.65] text-[#505050]">
                {UPCOMING_EVENTS_DATA.calendarSection.subtitle}
              </p>
            </div>
            <a
              href={UPCOMING_EVENTS_DATA.calendarSection.directUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2D376E] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#00A0BC]"
            >
              <CalendarIcon size={16} />
              <span>Open in Google Calendar</span>
              <ExternalLinkIcon size={14} />
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-[15px] border border-[#2D376E]/10 bg-white p-3 md:p-5 shadow-sm">
            <iframe
              src={UPCOMING_EVENTS_DATA.calendarSection.embedUrl}
              title="DRGEM Healthcare Upcoming Events Calendar"
              className="h-[580px] md:h-[660px] w-full rounded-[10px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Featured Exhibitions Summary Cards */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="max-w-[740px]">
          <h2 className="font-poppins text-[28px] md:text-[40px] font-semibold leading-[1.2] tracking-[-0.02em] text-black">
            {UPCOMING_EVENTS_DATA.exhibitionsHeading}
          </h2>
          <p className="mt-3 text-[16px] md:text-[18px] leading-[1.65] text-[#505050]">
            {UPCOMING_EVENTS_DATA.exhibitionsIntro}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {UPCOMING_EVENTS_DATA.exhibitions.map((exhibition) => (
            <article
              key={exhibition.id}
              className="flex flex-col justify-between rounded-[15px] border border-slate-200 bg-white p-7 shadow-xs transition-shadow duration-200 hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-[#D9F1F5] px-3.5 py-1 text-[12px] font-semibold text-[#2D376E]">
                    {exhibition.statusLabel}
                  </span>
                  {exhibition.booth ? (
                    <span className="text-[13px] font-semibold text-[#00A0BC]">
                      {exhibition.booth}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-4 font-poppins text-[22px] font-semibold text-[#2D376E]">
                  {exhibition.title}
                </h3>

                <div className="mt-3 space-y-1.5 text-[14px] text-[#505050]">
                  <p className="flex items-center gap-2 font-medium text-[#1a1a1a]">
                    <CalendarIcon size={15} className="text-[#00A0BC] shrink-0" />
                    <span>{exhibition.dates}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPinIcon size={15} className="text-[#00A0BC] shrink-0" />
                    <span>{exhibition.location}</span>
                  </p>
                </div>

                <p className="mt-4 text-[15px] leading-[1.65] text-[#505050]">
                  {exhibition.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exhibition.featuredSystems.map((system) => (
                    <span
                      key={system}
                      className="rounded-md bg-[#EFF1F6] px-2.5 py-1 text-[12.5px] font-medium text-[#2D376E]"
                    >
                      {system}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4 flex items-center justify-between">
                <Link
                  href={exhibition.articleHref}
                  className="text-[14px] font-semibold text-[#00A0BC] transition-colors hover:text-[#2D376E]"
                >
                  Read Event Coverage &rarr;
                </Link>
                <Link
                  href="/request-a-quote"
                  className="text-[13.5px] font-medium text-[#505050] hover:text-[#2D376E]"
                >
                  Schedule Meeting
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
