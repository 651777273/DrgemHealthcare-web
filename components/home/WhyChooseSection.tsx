import { ResilientImage } from "@/components/ui/ResilientImage";
import { WHY_CHOOSE_ITEMS, WHY_CHOOSE_SECTION } from "@/lib/data/home";

export default function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="w-full bg-white"
    >
      <div className="max-w-[1200px] mx-auto px-6 pt-[80px] pb-[70px] md:pt-[160px] md:pb-[90px]">
        <h2
          id="why-choose-heading"
          className="font-poppins text-[28px] md:text-[70px] font-medium leading-[1.12] tracking-[-0.02em] text-black text-center"
        >
          {WHY_CHOOSE_SECTION.heading}
        </h2>

        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px]">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div key={item.id} className="flex flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[15px] border-t-[4px] border-[#00A0BC] bg-[#eff1f6]">
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  fill
                  fallbackLabel={item.title}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>

              <h4 className="mt-5 font-poppins text-[18px] md:text-[24px] font-bold leading-[1.3] text-black">
                {item.title}
              </h4>

              <p className="mt-2.5 text-[14px] md:text-[16px] leading-[1.6] text-[#777777]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
