import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/company/PageHeroBanner";
import { ETHICS_DATA } from "@/lib/data/company";

export const metadata: Metadata = {
  title: ETHICS_DATA.meta.title,
  description: ETHICS_DATA.meta.description,
};

export default function EthicsPage() {
  return (
    <div className="bg-white">
      <PageHeroBanner
        eyebrow={ETHICS_DATA.hero.eyebrow}
        title={ETHICS_DATA.hero.title}
        subtitle={ETHICS_DATA.hero.subtitle}
      />

      <div className="mx-auto max-w-[960px] px-6 pb-20 pt-4 md:pb-28">
        {/* Ethical Management */}
        <section className="rounded-[15px] bg-[#EBF7FA] p-8 md:p-10">
          <h2 className="font-poppins text-[26px] md:text-[34px] font-semibold text-[#2D376E]">
            {ETHICS_DATA.management.heading}
          </h2>
          <div className="mt-4 space-y-4 text-[16px] leading-[1.75] text-[#333333]">
            {ETHICS_DATA.management.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Code of Ethics */}
        <section className="mt-14">
          <h2 className="font-poppins text-[28px] md:text-[36px] font-semibold text-black">
            {ETHICS_DATA.codeOfEthicsHeading}
          </h2>

          <div className="mt-8 space-y-6">
            {ETHICS_DATA.codeSections.map((section) => (
              <article
                key={section.number}
                className="rounded-[15px] border border-slate-200 bg-white p-7 md:p-8 shadow-xs"
              >
                <h3 className="font-poppins text-[20px] md:text-[22px] font-semibold text-[#2D376E]">
                  {section.title}
                </h3>
                <ul className="mt-4 space-y-3 text-[15.5px] leading-[1.75] text-[#505050]">
                  {section.clauses.map((clause, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00A0BC]" />
                      <span>{clause}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
