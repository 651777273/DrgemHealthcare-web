"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ResilientImage } from "@/components/ui/ResilientImage";
import { usePathname } from "next/navigation";
import {
  HEADER_CTA,
  HEADER_LOGO,
  LANGUAGE_OPTIONS,
  NAV_ITEMS,
  PARTNER_LOGIN_LINK,
} from "@/lib/data/navigation";
import type { LanguageOption, NavMenuItem } from "@/lib/types";
import {
  AngleDownIcon,
  CheckIcon,
  ExternalLinkIcon,
  FlagBadge,
  HamburgerIcon,
} from "@/components/ui/Icons";
import { ProductsMegaMenu } from "@/components/layout/ProductsMegaMenu";
import { MobileDrawer } from "@/components/layout/MobileDrawer";

function isNavItemActive(pathname: string, item: NavMenuItem): boolean {
  if (pathname === item.href) return true;
  if (item.children) {
    return item.children.some(
      (sub) => !sub.isExternal && sub.href !== "/" && pathname === sub.href,
    );
  }
  return false;
}

interface DesktopNavListProps {
  openMenuId: string | null;
  onEnterItem: (id: string) => void;
  onLeaveItem: () => void;
  onToggleItem: (id: string) => void;
  onCloseAll: () => void;
  pathname: string;
}

function DesktopNavList({
  openMenuId,
  onEnterItem,
  onLeaveItem,
  onToggleItem,
  onCloseAll,
  pathname,
}: DesktopNavListProps) {
  return (
    <nav
      aria-label="Main navigation"
      className="hidden lg:flex h-full items-center gap-7 xl:gap-9"
    >
      {NAV_ITEMS.map((item) => {
        const isOpen = openMenuId === item.id;
        const isActive = pathname !== "" && isNavItemActive(pathname, item);
        const hasDropdown =
          !item.hasMegaMenu && Boolean(item.children && item.children.length > 0);

        return (
          <div
            key={item.id}
            className="relative flex h-full items-center"
            onMouseEnter={() => onEnterItem(item.id)}
            onMouseLeave={onLeaveItem}
          >
            <div className="flex items-center gap-1">
              <Link
                href={item.href}
                onClick={onCloseAll}
                className={`py-2 text-[15px] font-medium tracking-[-0.01em] transition-colors ${
                  isActive || isOpen
                    ? "text-[#99D9E4]"
                    : "text-white/95 hover:text-[#99D9E4]"
                }`}
              >
                {item.label}
              </Link>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-label={`Toggle ${item.label} menu`}
                onClick={() => onToggleItem(item.id)}
                className={`p-1 rounded transition-colors ${
                  isActive || isOpen
                    ? "text-[#99D9E4]"
                    : "text-white/80 hover:text-[#99D9E4]"
                }`}
              >
                <AngleDownIcon
                  size={12}
                  className={`transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {hasDropdown && isOpen && item.children && (
              <div
                onMouseEnter={() => onEnterItem(item.id)}
                onMouseLeave={onLeaveItem}
                className="absolute left-0 top-full z-50 pt-1"
              >
                <div className="min-w-[225px] rounded-[12px] bg-white py-2 shadow-xl border border-slate-100 animate-fade-slide-down">
                  {item.children.map((sub) =>
                    sub.isExternal ? (
                      <a
                        key={sub.href}
                        href={sub.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onCloseAll}
                        className="flex items-center justify-between gap-3 px-4 py-2.5 text-[14px] font-medium text-[#2D376E] hover:bg-[#EBF7FA] hover:text-[#00A0BC] transition-colors"
                      >
                        <span>{sub.label}</span>
                        <ExternalLinkIcon size={13} className="opacity-70 shrink-0" />
                      </a>
                    ) : (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={onCloseAll}
                        className="block px-4 py-2.5 text-[14px] font-medium text-[#2D376E] hover:bg-[#EBF7FA] hover:text-[#00A0BC] transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ),
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

function DesktopNavActive(props: Omit<DesktopNavListProps, "pathname">) {
  const pathname = usePathname();
  return <DesktopNavList {...props} pathname={pathname} />;
}

function DesktopNavStatic(props: Omit<DesktopNavListProps, "pathname">) {
  return <DesktopNavList {...props} pathname="" />;
}

export function Header() {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageOption>(
    LANGUAGE_OPTIONS[0],
  );

  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeAllMenus = useCallback(() => {
    clearCloseTimer();
    setOpenMenuId(null);
    setLangOpen(false);
  }, [clearCloseTimer]);

  const handleEnterItem = useCallback(
    (id: string) => {
      clearCloseTimer();
      setLangOpen(false);
      setOpenMenuId(id);
    },
    [clearCloseTimer],
  );

  const handleLeaveItem = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenMenuId(null);
    }, 150);
  }, [clearCloseTimer]);

  const handleToggleItem = useCallback(
    (id: string) => {
      clearCloseTimer();
      setLangOpen(false);
      setOpenMenuId((prev) => (prev === id ? null : id));
    },
    [clearCloseTimer],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAllMenus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setLangOpen(false);
        setOpenMenuId((prev) => (prev === "products" ? prev : null));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      clearCloseTimer();
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [clearCloseTimer, closeAllMenus]);

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 w-full bg-[#2D376E] h-[50px] md:h-[75px] shadow-sm"
      >
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-4 px-4 md:px-6">
          <Link
            href={HEADER_LOGO.href}
            onClick={closeAllMenus}
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A0BC] rounded"
          >
            <ResilientImage
              src={HEADER_LOGO.src}
              alt={HEADER_LOGO.alt}
              width={160}
              height={36}
              preload={true}
              fallbackMode="logo"
              className="h-[24px] md:h-[34px] w-auto object-contain"
            />
          </Link>

          <Suspense
            fallback={
              <DesktopNavStatic
                openMenuId={openMenuId}
                onEnterItem={handleEnterItem}
                onLeaveItem={handleLeaveItem}
                onToggleItem={handleToggleItem}
                onCloseAll={closeAllMenus}
              />
            }
          >
            <DesktopNavActive
              openMenuId={openMenuId}
              onEnterItem={handleEnterItem}
              onLeaveItem={handleLeaveItem}
              onToggleItem={handleToggleItem}
              onCloseAll={closeAllMenus}
            />
          </Suspense>

          <div className="hidden lg:flex items-center gap-4 xl:gap-5 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setOpenMenuId(null);
                  setLangOpen((prev) => !prev);
                }}
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                aria-label="Select website language"
                className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[14px] font-medium text-white/95 hover:text-[#99D9E4] transition-colors"
              >
                <FlagBadge flagCode={selectedLanguage.flagCode} size={18} />
                <span>{selectedLanguage.label}</span>
                <AngleDownIcon
                  size={12}
                  className={`transition-transform duration-200 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {langOpen && (
                <div
                  role="listbox"
                  aria-label="Language options"
                  className="absolute right-0 top-full mt-3 w-[230px] max-h-[380px] overflow-y-auto rounded-[12px] bg-white py-1.5 shadow-xl border border-slate-100 animate-fade-slide-down z-50"
                >
                  {LANGUAGE_OPTIONS.map((lang) => {
                    const isSelected = lang.code === selectedLanguage.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setSelectedLanguage(lang);
                          setLangOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 px-3.5 py-2 text-left text-[13.5px] transition-colors ${
                          isSelected
                            ? "bg-[#EBF7FA] font-semibold text-[#00A0BC]"
                            : "text-[#2D376E] hover:bg-slate-50 hover:text-[#00A0BC]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <FlagBadge
                            flagCode={lang.flagCode}
                            size={17}
                            className={
                              lang.flagCode !== "us"
                                ? "!bg-[#2D376E]/10 !text-[#2D376E]"
                                : ""
                            }
                          />
                          <span className="truncate">
                            {lang.label}
                            {lang.nativeLabel !== lang.label && (
                              <span className="ml-1.5 text-[12px] text-slate-500">
                                ({lang.nativeLabel})
                              </span>
                            )}
                          </span>
                        </span>
                        {isSelected && (
                          <CheckIcon size={14} className="shrink-0 text-[#00A0BC]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href={HEADER_CTA.href}
              onClick={closeAllMenus}
              className="inline-flex items-center justify-center rounded-full bg-[#00A0BC] px-5 py-2 text-[14px] font-medium text-white shadow-sm hover:bg-[#00869e] transition-colors whitespace-nowrap"
            >
              {HEADER_CTA.label}
            </Link>

            <a
              href={PARTNER_LOGIN_LINK.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] italic font-medium text-[#46C0E8] underline underline-offset-4 hover:text-[#99D9E4] transition-colors whitespace-nowrap"
            >
              {PARTNER_LOGIN_LINK.label}
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2.5">
            <Link
              href={HEADER_CTA.href}
              onClick={closeAllMenus}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#00A0BC] px-3.5 py-1 text-[12.5px] font-medium text-white hover:bg-[#00869e] transition-colors"
            >
              {HEADER_CTA.label}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="rounded-lg p-1.5 text-white hover:bg-white/10 hover:text-[#99D9E4] transition-colors"
            >
              <HamburgerIcon size={24} />
            </button>
          </div>
        </div>

        <ProductsMegaMenu
          isOpen={openMenuId === "products"}
          onClose={closeAllMenus}
          onMouseEnterPanel={() => handleEnterItem("products")}
          onMouseLeavePanel={handleLeaveItem}
        />
      </header>

      <MobileDrawer
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        selectedLanguage={selectedLanguage}
        onSelectLanguage={setSelectedLanguage}
      />
    </>
  );
}
