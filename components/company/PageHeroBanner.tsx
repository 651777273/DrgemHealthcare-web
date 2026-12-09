import { ResilientImage } from "@/components/ui/ResilientImage";

interface PageHeroBannerProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export function PageHeroBanner({
  title,
  subtitle,
  eyebrow,
  imageSrc,
  imageAlt,
}: PageHeroBannerProps) {
  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Diagonal #2D376E / #00A0BC top geometric motif matching DRGEM subpage headers */}
      <div className="relative h-[130px] sm:h-[165px] md:h-[205px] w-full">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 210"
          preserveAspectRatio="none"
          className="h-full w-full block"
        >
          <rect width="1440" height="210" fill="#FFFFFF" />
          {/* Teal accent triangle peeking under the right diagonal slope */}
          <polygon points="480,145 1440,36 1440,210 720,210" fill="#00A0BC" />
          {/* Primary navy diagonal polygon */}
          <polygon points="0,0 1440,0 1440,36 0,205" fill="#2D376E" />
        </svg>
      </div>

      {/* Main hero content row */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 pb-12 md:pb-16">
        {imageSrc ? (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5 pt-2 md:pt-4">
              {eyebrow ? (
                <p className="mb-2 text-[14px] md:text-[15px] font-semibold uppercase tracking-wider text-[#00A0BC]">
                  {eyebrow}
                </p>
              ) : null}
              <h1 className="font-poppins text-[38px] sm:text-[46px] md:text-[54px] font-bold leading-[1.1] tracking-[-0.02em] text-black">
                {title}
              </h1>
              {subtitle ? (
                <p className="mt-4 md:mt-5 max-w-[440px] text-[16px] md:text-[20px] font-normal leading-[1.55] text-[#666666]">
                  {subtitle}
                </p>
              ) : null}
            </div>

            <div className="lg:col-span-7 lg:-mt-28 xl:-mt-32">
              <div className="overflow-hidden rounded-[15px] bg-[#EBF7FA]/50 shadow-md">
                <ResilientImage
                  src={imageSrc}
                  alt={imageAlt ?? title}
                  width={960}
                  height={560}
                  preload={true}
                  fallbackLabel={title}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="-mt-6 md:-mt-10 max-w-[780px] pt-2">
            {eyebrow ? (
              <p className="mb-2 text-[15px] md:text-[17px] font-semibold tracking-wide text-[#00A0BC]">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="font-poppins text-[38px] sm:text-[46px] md:text-[54px] font-bold leading-[1.12] tracking-[-0.02em] text-black">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-4 text-[17px] md:text-[20px] font-normal leading-[1.6] text-[#666666]">
                {subtitle}
              </p>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
