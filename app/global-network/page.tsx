import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/company/PageHeroBanner";
import {
  ExternalLinkIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/ui/Icons";
import { GLOBAL_NETWORK_DATA } from "@/lib/data/company";

export const metadata: Metadata = {
  title: GLOBAL_NETWORK_DATA.meta.title,
  description: GLOBAL_NETWORK_DATA.meta.description,
};

export default function GlobalNetworkPage() {
  return (
    <div className="bg-white">
      <PageHeroBanner
        title={GLOBAL_NETWORK_DATA.hero.title}
        subtitle={GLOBAL_NETWORK_DATA.hero.subtitle}
        imageSrc={GLOBAL_NETWORK_DATA.hero.image}
        imageAlt={GLOBAL_NETWORK_DATA.hero.imageAlt}
      />

      <section className="w-full bg-[#EFF1F6] py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6 space-y-10">
          {GLOBAL_NETWORK_DATA.offices.map((office) => {
            const emailList = (office.email ?? "")
              .split(",")
              .map((entry) => entry.trim())
              .filter(Boolean);

            return (
              <article
                key={office.id}
                className="overflow-hidden rounded-[15px] border border-slate-200 bg-white shadow-sm"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Office Details */}
                  <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-block rounded-full bg-[#D9F1F5] px-3.5 py-1 text-[12px] font-semibold text-[#2D376E]">
                          {office.type}
                        </span>
                        <span className="text-[13px] font-medium text-[#777777]">
                          {office.country}
                        </span>
                      </div>

                      <h2 className="mt-4 font-poppins text-[28px] md:text-[32px] font-semibold text-[#2D376E]">
                        {office.companyName}
                      </h2>

                      <p className="mt-3 flex items-start gap-2.5 text-[15px] leading-[1.65] text-[#505050]">
                        <MapPinIcon
                          size={18}
                          className="mt-1 shrink-0 text-[#00A0BC]"
                        />
                        <span>{office.address}</span>
                      </p>

                      <div className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-[14.5px] text-[#333333]">
                        {office.phone ? (
                          <p className="flex items-start gap-2.5">
                            <PhoneIcon
                              size={16}
                              className="mt-0.5 shrink-0 text-[#00A0BC]"
                            />
                            <span>
                              <strong className="font-semibold text-[#2D376E]">
                                TEL.
                              </strong>{" "}
                              {office.phone}
                            </span>
                          </p>
                        ) : null}

                        {office.fax ? (
                          <p className="flex items-start gap-2.5">
                            <PhoneIcon
                              size={16}
                              className="mt-0.5 shrink-0 text-[#8A94BC]"
                            />
                            <span>
                              <strong className="font-semibold text-[#2D376E]">
                                FAX.
                              </strong>{" "}
                              {office.fax}
                            </span>
                          </p>
                        ) : null}

                        {emailList.length > 0 ? (
                          <p className="flex items-start gap-2.5">
                            <MailIcon
                              size={16}
                              className="mt-0.5 shrink-0 text-[#00A0BC]"
                            />
                            <span>
                              <strong className="font-semibold text-[#2D376E]">
                                E-Mail.
                              </strong>{" "}
                              {emailList.map((email, index) => (
                                <span key={email}>
                                  {index > 0 ? ", " : ""}
                                  <a
                                    href={`mailto:${email}`}
                                    className="text-[#00A0BC] hover:underline"
                                  >
                                    {email}
                                  </a>
                                </span>
                              ))}
                            </span>
                          </p>
                        ) : null}
                      </div>

                      {office.secondaryDepartment ? (
                        <div className="mt-6 rounded-[12px] bg-[#EBF7FA] p-4">
                          <h3 className="font-poppins text-[16px] font-semibold text-[#2D376E]">
                            {office.secondaryDepartment.title}
                          </h3>
                          <div className="mt-2 space-y-1 text-[14px] text-[#505050]">
                            <p>
                              <strong className="text-[#2D376E]">TEL.</strong>{" "}
                              {office.secondaryDepartment.phone}
                            </p>
                            <p>
                              <strong className="text-[#2D376E]">E-Mail.</strong>{" "}
                              <a
                                href={`mailto:${office.secondaryDepartment.email}`}
                                className="text-[#00A0BC] hover:underline"
                              >
                                {office.secondaryDepartment.email}
                              </a>
                            </p>
                          </div>
                        </div>
                      ) : null}
                    </div>

                    <div className="mt-6">
                      <a
                        href={office.mapOpenUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#2D376E] transition-colors hover:text-[#00A0BC]"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLinkIcon size={14} />
                      </a>
                    </div>
                  </div>

                  {/* Google Maps Embed */}
                  <div className="min-h-[300px] lg:min-h-[380px] lg:col-span-7 bg-slate-100">
                    <iframe
                      src={office.mapEmbedUrl}
                      title={`${office.companyName} Location Map`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full min-h-[300px] lg:min-h-[380px] w-full border-0"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
