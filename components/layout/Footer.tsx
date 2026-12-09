import Link from "next/link";
import { ResilientImage } from "@/components/ui/ResilientImage";
import { FOOTER_CONFIG, SOCIAL_LINKS } from "@/lib/data/navigation";
import { SocialIcon } from "@/components/ui/Icons";

export function Footer() {
  return (
    <footer className="w-full bg-[#2D376E] text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Column 1: White Logo, Tagline, and 5 Social Links */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A0BC] rounded">
                <ResilientImage
                  src={FOOTER_CONFIG.logoPath}
                  alt="DRGEM Corporation"
                  width={185}
                  height={44}
                  fallbackMode="logo"
                  className="h-[38px] w-auto object-contain"
                />
              </Link>
              <p className="mt-5 max-w-[300px] text-[14px] leading-[1.7] text-white/85">
                {FOOTER_CONFIG.tagline}
              </p>
            </div>

            <div className="mt-7 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-[#00A0BC] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#99D9E4]"
                >
                  <SocialIcon platform={social.id} size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: White/30 Top Divider Rule + 5 Vertical Menu Links */}
          <div className="md:col-span-3">
            <div className="border-t border-white/30 pt-5">
              <nav aria-label="Footer navigation">
                <ul className="flex flex-col gap-3.5 text-[15px] font-medium">
                  {FOOTER_CONFIG.menuLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-white/90 transition-colors hover:text-[#99D9E4]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* Column 3: Addresses, Contacts, Domestic Distributor, Legal & Copyright */}
          <div className="md:col-span-5">
            <div className="border-t border-white/30 pt-5 space-y-4 text-[13.5px] leading-[1.7] text-white/85">
              <div className="space-y-1.5">
                <p>
                  <span className="font-semibold text-white">
                    {FOOTER_CONFIG.hqAddress.label}:
                  </span>{" "}
                  {FOOTER_CONFIG.hqAddress.address}
                </p>
                <p>
                  <span className="font-semibold text-white">
                    {FOOTER_CONFIG.factoryAddress.label}:
                  </span>{" "}
                  {FOOTER_CONFIG.factoryAddress.address}
                </p>
                <p className="pt-0.5">
                  <a
                    href={`tel:${FOOTER_CONFIG.contactPhone.replace(/[^+\d]/g, "")}`}
                    className="text-white/90 hover:text-[#99D9E4] transition-colors"
                  >
                    {FOOTER_CONFIG.contactPhone}
                  </a>
                  <span className="mx-2 text-white/40">|</span>
                  <a
                    href={`mailto:${FOOTER_CONFIG.contactEmail}`}
                    className="text-white/90 hover:text-[#99D9E4] transition-colors"
                  >
                    {FOOTER_CONFIG.contactEmail}
                  </a>
                </p>
              </div>

              <div className="space-y-0.5 pt-1">
                <p>
                  <span className="font-semibold text-white">
                    {FOOTER_CONFIG.domesticDistributor.label}:
                  </span>{" "}
                  {FOOTER_CONFIG.domesticDistributor.companyName}
                </p>
                <p>
                  <a
                    href={`tel:${FOOTER_CONFIG.domesticDistributor.phone.replace(/[^+\d]/g, "")}`}
                    className="text-white/90 hover:text-[#99D9E4] transition-colors"
                  >
                    {FOOTER_CONFIG.domesticDistributor.phone}
                  </a>
                  <span className="mx-2 text-white/40">|</span>
                  <a
                    href={`mailto:${FOOTER_CONFIG.domesticDistributor.email}`}
                    className="text-white/90 hover:text-[#99D9E4] transition-colors"
                  >
                    {FOOTER_CONFIG.domesticDistributor.email}
                  </a>
                </p>
              </div>

              <div className="border-t border-white/15 pt-4 space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] font-medium">
                  {FOOTER_CONFIG.legalLinks.map((link, index) => (
                    <span key={link.href} className="inline-flex items-center gap-4">
                      {index > 0 && (
                        <span className="text-white/30" aria-hidden="true">
                          |
                        </span>
                      )}
                      <Link
                        href={link.href}
                        className="text-white/90 hover:text-[#99D9E4] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </span>
                  ))}
                </div>
                <p className="text-[12.5px] text-white/65">
                  {FOOTER_CONFIG.copyright}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
