import type { Metadata } from "next";
import { ResilientImage } from "@/components/ui/ResilientImage";
import { PageHeroBanner } from "@/components/company/PageHeroBanner";
import {
  DownloadIcon,
  ExternalLinkIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/ui/Icons";
import { mediaUrl } from "@/lib/media";
import { TECHNICAL_SUPPORT_DATA } from "@/lib/data/company";

export const metadata: Metadata = {
  title: TECHNICAL_SUPPORT_DATA.meta.title,
  description: TECHNICAL_SUPPORT_DATA.meta.description,
};

export default function TechnicalSupportPage() {
  return (
    <div className="bg-white">
      <PageHeroBanner
        title={TECHNICAL_SUPPORT_DATA.hero.title}
        subtitle={TECHNICAL_SUPPORT_DATA.hero.subtitle}
        imageSrc={TECHNICAL_SUPPORT_DATA.hero.image}
        imageAlt={TECHNICAL_SUPPORT_DATA.hero.imageAlt}
      />

      {/* Customer Support Tools */}
      <section className="w-full bg-[#EFF1F6] py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[740px]">
              <h2 className="font-poppins text-[32px] md:text-[44px] font-semibold leading-[1.15] tracking-[-0.02em] text-black">
                {TECHNICAL_SUPPORT_DATA.toolsSection.heading}
              </h2>
              <p className="mt-4 text-[16px] md:text-[18px] leading-[1.65] text-[#505050]">
                {TECHNICAL_SUPPORT_DATA.toolsSection.intro}
              </p>
            </div>

            <a
              href={TECHNICAL_SUPPORT_DATA.toolsSection.serviceRequestFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2D376E] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#00A0BC]"
            >
              <span>Service Request Form</span>
              <ExternalLinkIcon size={14} />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {TECHNICAL_SUPPORT_DATA.toolsSection.tools.map((tool) => {
              const resolvedHref = tool.isDownload
                ? mediaUrl(tool.href)
                : tool.href;

              return (
                <article
                  key={tool.id}
                  className="group flex flex-col overflow-hidden rounded-[15px] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <a
                    href={resolvedHref}
                    target={tool.isExternal ? "_blank" : undefined}
                    rel={tool.isExternal ? "noopener noreferrer" : undefined}
                    download={tool.isDownload ? "DRGEM_SUPPORT.zip" : undefined}
                    className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#EBF7FA] p-6"
                  >
                    <ResilientImage
                      src={tool.image}
                      alt={tool.title}
                      width={360}
                      height={220}
                      fallbackLabel={tool.title}
                      className="h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </a>

                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-poppins text-[22px] font-semibold text-[#2D376E]">
                      {tool.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[15px] leading-[1.65] text-[#505050]">
                      {tool.description}
                    </p>
                    <div className="mt-6">
                      <a
                        href={resolvedHref}
                        target={tool.isExternal ? "_blank" : undefined}
                        rel={tool.isExternal ? "noopener noreferrer" : undefined}
                        download={
                          tool.isDownload ? "DRGEM_SUPPORT.zip" : undefined
                        }
                        className="inline-flex items-center gap-2 rounded-full bg-[#00A0BC] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#2D376E]"
                      >
                        <span>{tool.ctaLabel}</span>
                        {tool.isDownload ? (
                          <DownloadIcon size={15} />
                        ) : (
                          <ExternalLinkIcon size={14} />
                        )}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dedicated to Customer Satisfaction */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="max-w-[780px]">
          <h2 className="font-poppins text-[32px] md:text-[44px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#2D376E]">
            {TECHNICAL_SUPPORT_DATA.satisfactionSection.heading}
          </h2>
          <p className="mt-4 text-[16px] md:text-[18px] leading-[1.7] text-[#505050]">
            {TECHNICAL_SUPPORT_DATA.satisfactionSection.intro}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {TECHNICAL_SUPPORT_DATA.satisfactionSection.pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="rounded-[15px] border border-slate-200 bg-[#EBF7FA]/45 p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2D376E] font-poppins text-[18px] font-bold text-white">
                {pillar.number}
              </div>
              <h3 className="mt-4 font-poppins text-[21px] font-semibold text-[#2D376E]">
                {pillar.number}. {pillar.title}
              </h3>
              <ul className="mt-4 space-y-3 text-[14.5px] leading-[1.65] text-[#505050]">
                {pillar.points.map((point, index) => (
                  <li key={index} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00A0BC]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Regional Support Desks */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TECHNICAL_SUPPORT_DATA.directContacts.map((desk) => (
            <div
              key={desk.title}
              className="rounded-[15px] bg-[#2D376E] p-8 text-white shadow-sm"
            >
              <p className="text-[12.5px] font-semibold uppercase tracking-wider text-[#99D9E4]">
                {desk.region}
              </p>
              <h3 className="mt-2 font-poppins text-[23px] font-semibold">
                {desk.title}
              </h3>
              <p className="mt-2 text-[14.5px] text-white/80">
                For inquiries, reach us via phone or email.
              </p>
              <div className="mt-5 space-y-2.5 text-[15px]">
                <p className="flex items-center gap-2.5">
                  <PhoneIcon size={16} className="text-[#00A0BC] shrink-0" />
                  <a
                    href={`tel:${desk.phone.replace(/[^+\d]/g, "")}`}
                    className="font-medium hover:text-[#99D9E4] transition-colors"
                  >
                    Tel: {desk.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <MailIcon size={16} className="text-[#00A0BC] shrink-0" />
                  <a
                    href={`mailto:${desk.email}`}
                    className="font-medium hover:text-[#99D9E4] transition-colors"
                  >
                    E-mail: {desk.email}
                  </a>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
