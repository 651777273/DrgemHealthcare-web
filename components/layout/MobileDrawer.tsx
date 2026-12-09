"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ResilientImage } from "@/components/ui/ResilientImage";
import {
  HEADER_CTA,
  HEADER_LOGO,
  LANGUAGE_OPTIONS,
  NAV_ITEMS,
  PARTNER_LOGIN_LINK,
} from "@/lib/data/navigation";
import type { LanguageOption } from "@/lib/types";
import {
  AngleDownIcon,
  CheckIcon,
  CloseIcon,
  ExternalLinkIcon,
  FlagBadge,
} from "@/components/ui/Icons";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedLanguage: LanguageOption;
  onSelectLanguage: (lang: LanguageOption) => void;
}

export function MobileDrawer({
  isOpen,
  onClose,
  selectedLanguage,
  onSelectLanguage,
}: MobileDrawerProps) {
  const [expandedGroup, setExpandedGroup] = useState<string | null>("products");
  const [langExpanded, setLangExpanded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleGroup = (id: string) => {
    setExpandedGroup((prev) => (prev === id ? null : id));
  };

  return (
    <div
      className="fixed inset-0 z-[60] lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-[#000000B3] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 ml-auto flex h-full w-full max-w-[340px] flex-col bg-[#2D376E] text-white shadow-2xl">
        <div className="flex h-[56px] shrink-0 items-center justify-between border-b border-white/15 px-5">
          <Link href={HEADER_LOGO.href} onClick={onClose} className="flex items-center">
            <ResilientImage
              src={HEADER_LOGO.src}
              alt={HEADER_LOGO.alt}
              width={132}
              height={30}
              fallbackMode="logo"
              className="h-[24px] w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-white/90 hover:bg-white/10 hover:text-white transition-colors"
          >
            <CloseIcon size={22} />
          </button>
        </div>

        <nav
          aria-label="Mobile menu"
          className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-white/10"
        >
          {NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isExpanded = expandedGroup === item.id;

            return (
              <div key={item.id} className="py-2">
                {hasChildren ? (
                  <>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="flex-1 py-2 text-[16px] font-medium text-white hover:text-[#99D9E4] transition-colors"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleGroup(item.id)}
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${item.label} submenu`}
                        className="rounded-md p-2 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                      >
                        <AngleDownIcon
                          size={14}
                          className={`transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {isExpanded && item.children && (
                      <div className="mt-1 mb-2 space-y-1 border-l border-white/20 pl-3.5">
                        {item.children.map((sub) =>
                          sub.isExternal ? (
                            <a
                              key={sub.href}
                              href={sub.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={onClose}
                              className="flex items-center justify-between py-1.5 text-[14px] text-white/85 hover:text-[#99D9E4] transition-colors"
                            >
                              <span>{sub.label}</span>
                              <ExternalLinkIcon size={13} className="opacity-75" />
                            </a>
                          ) : (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={onClose}
                              className="block py-1.5 text-[14px] text-white/85 hover:text-[#99D9E4] transition-colors"
                            >
                              {sub.label}
                            </Link>
                          ),
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block py-2 text-[16px] font-medium text-white hover:text-[#99D9E4] transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            );
          })}

          <div className="py-3">
            <button
              type="button"
              onClick={() => setLangExpanded((prev) => !prev)}
              aria-expanded={langExpanded}
              className="flex w-full items-center justify-between py-2 text-[15px] font-medium text-white hover:text-[#99D9E4] transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <FlagBadge flagCode={selectedLanguage.flagCode} size={18} />
                <span>{selectedLanguage.label}</span>
              </span>
              <AngleDownIcon
                size={14}
                className={`transition-transform duration-200 ${
                  langExpanded ? "rotate-180" : ""
                }`}
              />
            </button>

            {langExpanded && (
              <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-[12px] bg-white/10 p-2">
                {LANGUAGE_OPTIONS.map((lang) => {
                  const isActive = lang.code === selectedLanguage.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        onSelectLanguage(lang);
                        setLangExpanded(false);
                      }}
                      className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors ${
                        isActive
                          ? "bg-[#00A0BC] text-white font-semibold"
                          : "text-white/90 hover:bg-white/10"
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <FlagBadge flagCode={lang.flagCode} size={15} />
                        <span className="truncate">{lang.nativeLabel}</span>
                      </span>
                      {isActive && <CheckIcon size={13} className="shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        <div className="shrink-0 space-y-3 border-t border-white/15 px-5 py-5 bg-[#262f5f]">
          <Link
            href={HEADER_CTA.href}
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-full bg-[#00A0BC] px-5 py-2.5 text-[15px] font-semibold text-white shadow-sm hover:bg-[#00869e] transition-colors"
          >
            {HEADER_CTA.label}
          </Link>
          <div className="text-center">
            <a
              href={PARTNER_LOGIN_LINK.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-[14px] italic font-medium text-[#46C0E8] underline underline-offset-4 hover:text-[#99D9E4] transition-colors"
            >
              <span>{PARTNER_LOGIN_LINK.label}</span>
              <ExternalLinkIcon size={13} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
