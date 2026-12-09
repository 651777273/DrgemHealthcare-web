import Link from "next/link";
import { ResilientImage } from "@/components/ui/ResilientImage";
import type { CatalogPageData } from "@/lib/data/products";

interface ProductCatalogViewProps {
  data: CatalogPageData;
}

export function ProductCatalogView({ data }: ProductCatalogViewProps) {
  return (
    <div className="w-full bg-white">
      {/* Diagonal geometric brand hero header matching live DRGEM subpages */}
      <section className="relative overflow-hidden bg-white pb-12 md:pb-16">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 h-[140px] sm:h-[180px] md:h-[220px] w-full"
        >
          {/* Teal geometric wedge visible under right diagonal */}
          <polygon points="460,115 1440,10 1440,195 760,195" fill="#00A0BC" />
          {/* Primary navy diagonal band sloping up from left to right */}
          <polygon points="0,0 1440,0 1440,36 0,210" fill="#2D376E" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1240px] px-6 pt-[120px] sm:pt-[135px] md:pt-[110px]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5 lg:pt-10">
              <h1 className="font-poppins text-[36px] sm:text-[44px] md:text-[52px] font-semibold leading-[1.12] tracking-[-0.02em] text-black">
                {data.heroTitle}
              </h1>
              <p className="mt-4 max-w-[440px] text-[16px] md:text-[18px] leading-[1.6] text-[#666666]">
                {data.heroSubtitle}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[15px] bg-[#e9eff8] shadow-lg">
                <ResilientImage
                  src={data.heroImage}
                  alt={data.heroTitle}
                  fill
                  preload={true}
                  fallbackLabel={data.heroTitle}
                  sizes="(max-width: 1024px) 100vw, 700px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* #EBF7FA ice-blue intro band */}
      <section className="w-full bg-[#EBF7FA] py-12 md:py-16">
        <div className="mx-auto max-w-[1040px] px-6">
          <h2 className="text-center font-poppins text-[28px] md:text-[36px] font-medium leading-[1.25] text-[#222222]">
            {data.introHeading}
          </h2>

          <p className="mt-5 text-[15px] md:text-[16.5px] leading-[1.75] text-[#333333]">
            {data.introLead}
          </p>

          {data.introBullets && data.introBullets.length > 0 && (
            <ul className="mt-5 space-y-2.5 pl-5 text-[15px] md:text-[16px] leading-[1.7] text-[#333333] list-disc">
              {data.introBullets.map((item) => (
                <li key={item.bold}>
                  <strong className="font-semibold text-[#1a1a1a]">
                    {item.bold}
                  </strong>{" "}
                  {item.text}
                </li>
              ))}
            </ul>
          )}

          {data.introClosing && (
            <p className="mt-5 text-[15px] md:text-[16.5px] leading-[1.75] text-[#333333]">
              {data.introClosing}
            </p>
          )}
        </div>
      </section>

      {/* Product group sections */}
      <div className="mx-auto max-w-[1200px] px-6 py-12 md:py-16 space-y-16 md:space-y-20">
        {data.groups.map((group) => {
          const gridCols =
            group.cards.length === 1
              ? "grid-cols-1 max-w-[380px]"
              : group.cards.length === 2
                ? "grid-cols-1 sm:grid-cols-2 max-w-[820px]"
                : group.cards.length === 4
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

          return (
            <section
              key={group.id}
              id={group.id}
              aria-labelledby={`group-${group.id}`}
            >
              <div className="max-w-[920px]">
                <h2
                  id={`group-${group.id}`}
                  className="font-poppins text-[26px] md:text-[34px] font-medium leading-[1.25] text-[#00A0BC]"
                >
                  {group.title}
                </h2>
                <p className="mt-3 text-[15px] md:text-[16px] leading-[1.7] text-[#333333]">
                  {group.leadBold && (
                    <strong className="font-semibold text-[#1a1a1a]">
                      {group.leadBold}{" "}
                    </strong>
                  )}
                  {group.description}
                </p>
              </div>

              <div className={`mt-8 grid gap-7 ${gridCols}`}>
                {group.cards.map((card) => (
                  <Link
                    key={`${group.id}-${card.name}`}
                    href={card.href}
                    className="group flex flex-col rounded-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A0BC]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[15px] border border-slate-100 bg-[#f6f8fc] shadow-sm transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-lg">
                      <ResilientImage
                        src={card.image}
                        alt={card.name}
                        fill
                        fallbackLabel={card.name}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    <div className="pt-4">
                      <h3 className="font-poppins text-[18px] md:text-[20px] font-semibold leading-[1.3] text-[#1a1a1a] transition-colors group-hover:text-[#00A0BC]">
                        {card.name}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.6] text-[#555555]">
                        {card.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
