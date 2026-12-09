"use client";

import Link from "next/link";
import { ResilientImage } from "@/components/ui/ResilientImage";
import { MEGA_MENU_CARDS } from "@/lib/data/navigation";
import type { MegaMenuCard } from "@/lib/types";
import { ChevronRightIcon } from "@/components/ui/Icons";

interface ProductsMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnterPanel: () => void;
  onMouseLeavePanel: () => void;
}

function TallMegaCard({
  card,
  onClose,
}: {
  card: MegaMenuCard;
  onClose: () => void;
}) {
  return (
    <Link
      href={card.href}
      onClick={onClose}
      className="group flex flex-col overflow-hidden rounded-[15px] shadow-sm hover:shadow-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A0BC]"
    >
      <div className="relative h-[390px] w-full overflow-hidden rounded-t-[15px] bg-[#1e2652]">
        <ResilientImage
          src={card.image}
          alt={card.title}
          fill
          sizes="(max-width: 1280px) 20vw, 240px"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2D376E]/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      </div>
      <div className="flex h-[50px] items-center justify-center rounded-b-[15px] bg-[#D9F1F5] px-3 text-center transition-colors duration-200 group-hover:bg-[#00A0BC]">
        <span className="font-poppins text-[14.5px] font-semibold tracking-[-0.01em] text-[#2D376E] transition-colors duration-200 group-hover:text-white">
          {card.title}
        </span>
      </div>
    </Link>
  );
}

function StackedMegaCard({
  card,
  onClose,
}: {
  card: MegaMenuCard;
  onClose: () => void;
}) {
  return (
    <Link
      href={card.href}
      onClick={onClose}
      className="group flex h-[95px] w-full overflow-hidden rounded-[15px] bg-[#D9F1F5] shadow-sm hover:shadow-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A0BC]"
    >
      <div className="relative h-full w-[98px] shrink-0 overflow-hidden bg-[#1e2652]">
        <ResilientImage
          src={card.image}
          alt={card.title}
          fill
          sizes="100px"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 items-center justify-between gap-2 px-3.5 transition-colors duration-200 group-hover:bg-[#00A0BC]">
        <span className="font-poppins text-[13.5px] font-semibold leading-snug text-[#2D376E] transition-colors duration-200 group-hover:text-white">
          {card.title}
        </span>
        <ChevronRightIcon
          size={15}
          className="shrink-0 text-[#2D376E]/60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white"
        />
      </div>
    </Link>
  );
}

export function ProductsMegaMenu({
  isOpen,
  onClose,
  onMouseEnterPanel,
  onMouseLeavePanel,
}: ProductsMegaMenuProps) {
  if (!isOpen) return null;

  const col1 = MEGA_MENU_CARDS.find((card) => card.colGroup === 1);
  const col2 = MEGA_MENU_CARDS.find((card) => card.colGroup === 2);
  const col3 = MEGA_MENU_CARDS.find((card) => card.colGroup === 3);
  const col4 = MEGA_MENU_CARDS.filter((card) => card.colGroup === 4);
  const col5 = MEGA_MENU_CARDS.find((card) => card.colGroup === 5);

  return (
    <div
      className="fixed inset-x-0 top-[75px] bottom-0 z-40 hidden lg:block"
      role="region"
      aria-label="Products catalog navigation"
    >
      <div
        className="absolute inset-0 bg-[#000000B3] transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        onMouseEnter={onMouseEnterPanel}
        onMouseLeave={onMouseLeavePanel}
        className="relative z-10 w-full bg-white shadow-2xl border-t border-slate-100 animate-fade-slide-down"
      >
        <div className="mx-auto max-w-[1280px] px-6 py-7">
          <div className="grid grid-cols-5 gap-4">
            <div>{col1 && <TallMegaCard card={col1} onClose={onClose} />}</div>
            <div>{col2 && <TallMegaCard card={col2} onClose={onClose} />}</div>
            <div>{col3 && <TallMegaCard card={col3} onClose={onClose} />}</div>
            <div className="flex flex-col gap-[20px]">
              {col4.map((card) => (
                <StackedMegaCard key={card.id} card={card} onClose={onClose} />
              ))}
            </div>
            <div>{col5 && <TallMegaCard card={col5} onClose={onClose} />}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
