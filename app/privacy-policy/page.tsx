import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/company/PageHeroBanner";
import { ExternalLinkIcon } from "@/components/ui/Icons";
import { PRIVACY_POLICY_DATA } from "@/lib/data/company";

export const metadata: Metadata = {
  title: PRIVACY_POLICY_DATA.meta.title,
  description: PRIVACY_POLICY_DATA.meta.description,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <PageHeroBanner
        eyebrow={PRIVACY_POLICY_DATA.hero.eyebrow}
        title={PRIVACY_POLICY_DATA.hero.title}
        subtitle={PRIVACY_POLICY_DATA.hero.subtitle}
      />

      <article className="mx-auto max-w-[920px] px-6 pb-20 pt-4 md:pb-28 space-y-12">
        <div className="rounded-[15px] border border-slate-200 bg-[#EBF7FA]/55 px-6 py-5">
          <p className="text-[14px] font-semibold text-[#2D376E]">
            Effective Date: {PRIVACY_POLICY_DATA.effectiveDate}
          </p>
          <p className="mt-3 text-[15.5px] leading-[1.75] text-[#505050]">
            {PRIVACY_POLICY_DATA.intro}
          </p>
        </div>

        {/* Article 1 */}
        <section className="space-y-5">
          <h2 className="font-poppins text-[24px] md:text-[28px] font-semibold text-[#2D376E]">
            {PRIVACY_POLICY_DATA.article1.heading}
          </h2>
          <p className="text-[15.5px] leading-[1.75] text-[#505050]">
            {PRIVACY_POLICY_DATA.article1.intro}
          </p>
          <div className="space-y-4">
            {PRIVACY_POLICY_DATA.article1.sections.map((section) => (
              <div
                key={section.title}
                className="rounded-[12px] border border-slate-200 bg-white p-6"
              >
                <h3 className="font-poppins text-[18px] font-semibold text-[#1a1a1a]">
                  {section.title}
                </h3>
                <div className="mt-3 space-y-2.5 text-[15px] leading-[1.7] text-[#505050]">
                  {section.items.map((item, idx) => (
                    <p key={idx}>{item}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Article 2 */}
        <section className="space-y-5">
          <h2 className="font-poppins text-[24px] md:text-[28px] font-semibold text-[#2D376E]">
            {PRIVACY_POLICY_DATA.article2.heading}
          </h2>
          <p className="text-[15.5px] leading-[1.75] text-[#505050]">
            {PRIVACY_POLICY_DATA.article2.intro}
          </p>
          <p className="text-[15.5px] font-medium leading-[1.75] text-[#1a1a1a]">
            {PRIVACY_POLICY_DATA.article2.generalRule}
          </p>

          <div className="space-y-6">
            {PRIVACY_POLICY_DATA.article2.schedules.map((schedule) => (
              <div
                key={schedule.heading}
                className="overflow-hidden rounded-[12px] border border-slate-200"
              >
                <div className="bg-[#2D376E] px-5 py-3.5 text-[15px] font-semibold text-white">
                  {schedule.heading}
                </div>
                <div className="divide-y divide-slate-200 bg-white">
                  {schedule.rows.map((row) => (
                    <div
                      key={row.record}
                      className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
                    >
                      <span className="text-[14.5px] leading-[1.6] text-[#333333] sm:max-w-[75%]">
                        {row.record}
                      </span>
                      <span className="inline-flex w-fit shrink-0 rounded-full bg-[#D9F1F5] px-3.5 py-1 text-[13px] font-semibold text-[#2D376E]">
                        {row.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Article 3 */}
        <section className="space-y-4">
          <h2 className="font-poppins text-[24px] md:text-[28px] font-semibold text-[#2D376E]">
            {PRIVACY_POLICY_DATA.article3.heading}
          </h2>
          <p className="text-[15.5px] leading-[1.75] text-[#505050]">
            {PRIVACY_POLICY_DATA.article3.intro}
          </p>
          <ul className="space-y-2 rounded-[12px] border border-slate-200 bg-[#EFF1F6]/60 p-5 text-[15px] font-medium text-[#1a1a1a]">
            {PRIVACY_POLICY_DATA.article3.rights.map((right) => (
              <li key={right}>{right}</li>
            ))}
          </ul>
          <div className="space-y-3 text-[15.5px] leading-[1.75] text-[#505050]">
            {PRIVACY_POLICY_DATA.article3.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Article 4 */}
        <section className="space-y-4">
          <h2 className="font-poppins text-[24px] md:text-[28px] font-semibold text-[#2D376E]">
            {PRIVACY_POLICY_DATA.article4.heading}
          </h2>
          <p className="text-[15.5px] leading-[1.75] text-[#505050]">
            {PRIVACY_POLICY_DATA.article4.intro}
          </p>
          <div className="space-y-4">
            {PRIVACY_POLICY_DATA.article4.items.map((item) => (
              <div
                key={item.title}
                className="rounded-[12px] border border-slate-200 bg-white p-6"
              >
                <h3 className="font-poppins text-[18px] font-semibold text-[#1a1a1a]">
                  {item.title}
                </h3>
                <div className="mt-2.5 space-y-2 text-[15px] leading-[1.7] text-[#505050]">
                  {item.details.map((detail, idx) => (
                    <p key={idx}>{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Article 5 */}
        <section className="space-y-4">
          <h2 className="font-poppins text-[24px] md:text-[28px] font-semibold text-[#2D376E]">
            {PRIVACY_POLICY_DATA.article5.heading}
          </h2>
          <div className="space-y-3 text-[15.5px] leading-[1.75] text-[#505050]">
            {PRIVACY_POLICY_DATA.article5.clauses.map((clause, idx) => (
              <p key={idx}>{clause}</p>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {PRIVACY_POLICY_DATA.article5.methods.map((method) => (
              <div
                key={method.label}
                className="rounded-[12px] border border-slate-200 bg-[#EBF7FA]/45 p-5"
              >
                <h3 className="font-poppins text-[16px] font-semibold text-[#2D376E]">
                  {method.label}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-[#505050]">
                  {method.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Article 6 */}
        <section className="space-y-4">
          <h2 className="font-poppins text-[24px] md:text-[28px] font-semibold text-[#2D376E]">
            {PRIVACY_POLICY_DATA.article6.heading}
          </h2>
          <div className="space-y-3 text-[15.5px] leading-[1.75] text-[#505050]">
            {PRIVACY_POLICY_DATA.article6.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          <div className="overflow-x-auto rounded-[12px] border border-slate-200">
            <table className="w-full border-collapse text-left text-[14.5px]">
              <thead>
                <tr className="bg-[#2D376E] text-white">
                  {PRIVACY_POLICY_DATA.article6.tableHeaders.map((header) => (
                    <th key={header} className="px-4 py-3 font-semibold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {PRIVACY_POLICY_DATA.article6.tableRows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 ${
                          cIdx === 0
                            ? "font-semibold text-[#2D376E]"
                            : "text-[#505050]"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Article 7 */}
        <section className="space-y-4">
          <h2 className="font-poppins text-[24px] md:text-[28px] font-semibold text-[#2D376E]">
            {PRIVACY_POLICY_DATA.article7.heading}
          </h2>
          <p className="text-[15.5px] leading-[1.75] text-[#505050]">
            {PRIVACY_POLICY_DATA.article7.intro}
          </p>
          <div className="overflow-x-auto rounded-[12px] border border-slate-200">
            <table className="w-full border-collapse text-left text-[14.5px]">
              <thead>
                <tr className="bg-[#2D376E] text-white">
                  {PRIVACY_POLICY_DATA.article7.tableHeaders.map((header) => (
                    <th key={header} className="px-4 py-3 font-semibold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {PRIVACY_POLICY_DATA.article7.tableRows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 ${
                          cIdx === 0
                            ? "font-semibold text-[#2D376E]"
                            : "text-[#505050]"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-[15.5px] leading-[1.75] text-[#505050]">
            {PRIVACY_POLICY_DATA.article7.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Article 8 */}
        <section className="space-y-4">
          <h2 className="font-poppins text-[24px] md:text-[28px] font-semibold text-[#2D376E]">
            {PRIVACY_POLICY_DATA.article8.heading}
          </h2>
          <p className="text-[15.5px] leading-[1.75] text-[#505050]">
            {PRIVACY_POLICY_DATA.article8.intro}
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {PRIVACY_POLICY_DATA.article8.measures.map((measure) => (
              <div
                key={measure.title}
                className="rounded-[12px] border border-slate-200 bg-[#EFF1F6]/65 p-5"
              >
                <h3 className="font-poppins text-[17px] font-semibold text-[#2D376E]">
                  {measure.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#505050]">
                  {measure.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Article 9 & Article 10 */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-[15px] border border-slate-200 bg-[#EBF7FA]/55 p-6 space-y-3">
            <h2 className="font-poppins text-[20px] font-semibold text-[#2D376E]">
              {PRIVACY_POLICY_DATA.article9.heading}
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-[#505050]">
              {PRIVACY_POLICY_DATA.article9.intro}
            </p>
            <div className="rounded-[10px] bg-white p-4 text-[14.5px] space-y-1 text-[#333333]">
              <p>
                <strong>Name:</strong>{" "}
                {PRIVACY_POLICY_DATA.article9.officer.name}
              </p>
              <p>
                <strong>Title:</strong>{" "}
                {PRIVACY_POLICY_DATA.article9.officer.title}
              </p>
              <p>
                <strong>Contact:</strong>{" "}
                {PRIVACY_POLICY_DATA.article9.officer.contact}
              </p>
              <p className="text-[13px] text-[#777777]">
                {PRIVACY_POLICY_DATA.article9.officer.note}
              </p>
            </div>
            <p className="text-[14px] leading-[1.65] text-[#505050]">
              {PRIVACY_POLICY_DATA.article9.closing}
            </p>
          </section>

          <section className="rounded-[15px] border border-slate-200 bg-[#EBF7FA]/55 p-6 space-y-3">
            <h2 className="font-poppins text-[20px] font-semibold text-[#2D376E]">
              {PRIVACY_POLICY_DATA.article10.heading}
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-[#505050]">
              {PRIVACY_POLICY_DATA.article10.intro}
            </p>
            <div className="rounded-[10px] bg-white p-4 text-[14.5px] space-y-1 text-[#333333]">
              <p>
                <strong>Department Name:</strong>{" "}
                {PRIVACY_POLICY_DATA.article10.department.name}
              </p>
              <p>
                <strong>Person in Charge:</strong>{" "}
                {PRIVACY_POLICY_DATA.article10.department.personInCharge}
              </p>
              <p>
                <strong>Contact:</strong>{" "}
                {PRIVACY_POLICY_DATA.article10.department.contact}
              </p>
            </div>
          </section>
        </div>

        {/* Article 11 */}
        <section className="space-y-4">
          <h2 className="font-poppins text-[24px] md:text-[28px] font-semibold text-[#2D376E]">
            {PRIVACY_POLICY_DATA.article11.heading}
          </h2>
          <p className="text-[15.5px] leading-[1.75] text-[#505050]">
            {PRIVACY_POLICY_DATA.article11.intro}
          </p>
          <div className="rounded-[15px] bg-[#EFF1F6] p-6">
            <ul className="space-y-3 text-[14.5px]">
              {PRIVACY_POLICY_DATA.article11.agencies.map((agency) => (
                <li
                  key={agency.url}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5 last:border-b-0 last:pb-0"
                >
                  <div>
                    <span className="font-semibold text-[#1a1a1a]">
                      {agency.label}
                    </span>{" "}
                    <span className="text-[#505050]">{agency.phone}</span>
                  </div>
                  <a
                    href={agency.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#00A0BC] hover:underline"
                  >
                    <span>{agency.domain}</span>
                    <ExternalLinkIcon size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Article 12 */}
        <section className="space-y-3 border-t border-slate-200 pt-8">
          <h2 className="font-poppins text-[24px] md:text-[28px] font-semibold text-[#2D376E]">
            {PRIVACY_POLICY_DATA.article12.heading}
          </h2>
          <p className="text-[15.5px] leading-[1.75] text-[#505050]">
            {PRIVACY_POLICY_DATA.article12.text}
          </p>
        </section>
      </article>
    </div>
  );
}
