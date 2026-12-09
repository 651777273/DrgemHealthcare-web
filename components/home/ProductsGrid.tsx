import Link from "next/link";
import { ResilientImage } from "@/components/ui/ResilientImage";
import { HOME_PRODUCTS, PRODUCTS_SECTION } from "@/lib/data/home";

export default function ProductsGrid() {
  return (
    <section
      aria-labelledby="our-products-heading"
      className="w-full bg-white"
    >
      <div className="max-w-[1200px] mx-auto px-6 py-[80px] md:pt-[160px] md:pb-[120px]">
        <div className="max-w-[920px] mx-auto text-center">
          <h2
            id="our-products-heading"
            className="font-poppins text-[36px] md:text-[70px] font-medium leading-[1.12] tracking-[-0.02em] text-black"
          >
            {PRODUCTS_SECTION.heading}
          </h2>
          <p className="mt-4 md:mt-6 text-[16px] md:text-[20px] leading-[1.6] text-[#505050]">
            {PRODUCTS_SECTION.intro}
          </p>
        </div>

        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px]">
          {HOME_PRODUCTS.map((product) => (
            <Link
              key={product.id}
              href={product.href}
              className="group flex flex-col rounded-[15px] overflow-hidden shadow-sm transition-shadow duration-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A0BC]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[15px] bg-[#eff1f6]">
                <ResilientImage
                  src={product.image}
                  alt={product.alt}
                  fill
                  fallbackLabel={product.title}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col bg-[#00A0BC] rounded-b-[15px] p-6 text-white">
                <h3 className="font-poppins text-[21px] font-semibold leading-[1.3] text-white">
                  {product.title}
                </h3>
                <div
                  aria-hidden="true"
                  className="my-3.5 h-[1px] w-[88%] bg-white/75"
                />
                <p className="text-[14px] md:text-[15px] leading-[1.6] text-white/95">
                  {product.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 md:mt-14 flex justify-center">
          <Link
            href={PRODUCTS_SECTION.ctaHref}
            className="inline-flex items-center justify-center rounded-[30px] bg-[#3C4D8F] px-8 py-3.5 font-poppins text-[15px] md:text-[16px] font-medium text-white transition-colors duration-200 hover:bg-[#00A0BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3C4D8F]"
          >
            {PRODUCTS_SECTION.ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
