"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { NAV_LINKS } from "@/data/site";
import { useScrollSpy } from "@/hooks/useInView";
import { useNavScroll } from "@/hooks/useNavScroll";
import { CloseIcon, MenuIcon } from "./icons";

const NAVBAR_HEIGHT = 64;

function scrollToSection(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => { setMounted(true); }, []);

  const { scrolled, shrunk } = useNavScroll();

  const sectionIds = useMemo(
    () => NAV_LINKS.map((l) => l.href.replace("#", "")),
    []
  );
  const activeId = useScrollSpy(sectionIds);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const wasOpen = menuOpen;
      setMenuOpen(false);
      setTimeout(() => scrollToSection(href), wasOpen ? 180 : 0);
    },
    [menuOpen]
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenuOpen(false); toggleRef.current?.focus(); }
    };
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node))
        setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [menuOpen]);

  // shrunk state hanya aktif setelah mount agar SSR == initial client
  const isShrunk = mounted && shrunk && !menuOpen;

  return (
    // Wrapper sticky — selalu ada, tidak pernah hilang
    <div className="sticky top-0 z-50 pt-[env(safe-area-inset-top)]">

      {/* ── Full-width bar (saat di atas) ── */}
      <header
        ref={headerRef}
        className={[
          "w-full border-b border-line bg-bg transition-all duration-300 ease-out",
          mounted && scrolled ? "shadow-sm" : "",
          // saat shrunk: sembunyikan bar penuh tapi tetap dalam DOM agar ref valid
          isShrunk ? "pointer-events-none opacity-0 -translate-y-2" : "opacity-100 translate-y-0",
        ].filter(Boolean).join(" ")}
        aria-hidden={isShrunk}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1080px] items-center justify-between gap-4 px-5">
          <NavLogo onClick={(e) => handleNavClick(e, "#home")} />

          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-sage focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sage md:hidden"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((p) => !p)}
            tabIndex={isShrunk ? -1 : 0}
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
            <NavLinks
              activeId={mounted ? activeId : ""}
              onLinkClick={handleNavClick}
              tabIndex={isShrunk ? -1 : 0}
            />
          </nav>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Navigasi seluler"
            className="border-t border-line bg-bg px-5 pb-4 pt-2 md:hidden"
          >
            <div className="mx-auto flex max-w-[1080px] flex-col gap-0.5">
              <NavLinks
                activeId={mounted ? activeId : ""}
                onLinkClick={handleNavClick}
                mobile
              />
            </div>
          </nav>
        )}
      </header>

      {/* ── Floating pill (saat scroll > 80px) ── */}
      <div
        className={[
          "absolute left-1/2 top-3 -translate-x-1/2",
          "transition-all duration-300 ease-out",
          isShrunk
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-3 pointer-events-none",
        ].join(" ")}
        aria-hidden={!isShrunk}
      >
        <div className="flex h-11 items-center gap-2 rounded-full border border-line bg-bg px-3 shadow-lg shadow-ink/10">
          {/* Logo kecil */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-1.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sage"
            tabIndex={isShrunk ? 0 : -1}
            aria-label="Kembali ke atas"
          >
            <Image
              src="/logo.png"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 rounded-md object-contain"
            />
            <span className="font-serif text-[1rem] leading-none text-ink">
              bhawa<span className="text-sage">.clo</span>
            </span>
          </a>

          <span className="mx-1.5 h-4 w-px bg-line" />

          {/* Nav links kompak */}
          <nav aria-label="Navigasi utama (kompak)" className="hidden items-center gap-0.5 sm:flex">
            {NAV_LINKS.map((link) => {
              const isActive = mounted && activeId === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  tabIndex={isShrunk ? 0 : -1}
                  className={[
                    "relative rounded-full px-3 py-1.5 text-[0.8rem] font-medium transition-colors duration-150",
                    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sage",
                    isActive ? "text-sage" : "text-mute hover:text-ink",
                  ].join(" ")}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 h-0.5 w-3 -translate-x-1/2 rounded-full bg-sage" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Hamburger di pill — mobile only */}
          <button
            type="button"
            onClick={() => { setMenuOpen((p) => !p); }}
            tabIndex={isShrunk ? 0 : -1}
            aria-label="Menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink hover:border-sage sm:hidden"
          >
            <MenuIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile dropdown dari pill */}
        {menuOpen && isShrunk && (
          <div className="absolute left-1/2 top-[calc(100%+6px)] w-[min(260px,80vw)] -translate-x-1/2 rounded-2xl border border-line bg-bg p-2 shadow-xl shadow-ink/10 sm:hidden">
            <NavLinks
              activeId={mounted ? activeId : ""}
              onLinkClick={handleNavClick}
              mobile
            />
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Sub-components ── */

function NavLogo({ onClick }: { onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      className="flex shrink-0 items-center gap-2.5 py-1 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sage"
      aria-label="bhawa.clo — kembali ke atas"
    >
      <Image
        src="/logo.png"
        alt="bhawa.clo logo"
        width={32}
        height={32}
        className="h-8 w-8 rounded-lg object-contain"
        priority
      />
      <span className="font-serif text-[1.45rem] leading-none text-ink">
        bhawa<span className="text-sage">.clo</span>
      </span>
    </a>
  );
}

function NavLinks({
  activeId,
  onLinkClick,
  mobile = false,
  tabIndex = 0,
}: {
  activeId: string;
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  mobile?: boolean;
  tabIndex?: number;
}) {
  return (
    <>
      {NAV_LINKS.map((link) => {
        const isActive = activeId === link.href.replace("#", "");
        if (mobile) {
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => onLinkClick(e, link.href)}
              tabIndex={tabIndex}
              className={[
                "flex min-h-11 items-center gap-3 rounded-xl px-3",
                "text-[0.95rem] font-medium transition-colors duration-150",
                "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sage",
                isActive ? "bg-soft text-sage" : "text-ink hover:bg-soft hover:text-sage",
              ].join(" ")}
            >
              {isActive && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />}
              {link.label}
            </a>
          );
        }
        return (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => onLinkClick(e, link.href)}
            tabIndex={tabIndex}
            className={[
              "relative inline-flex min-h-10 items-center rounded-full px-4 text-[0.9rem] font-medium",
              "transition-colors duration-200",
              "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sage",
              isActive ? "bg-soft text-sage" : "text-mute hover:bg-soft hover:text-ink",
            ].join(" ")}
          >
            {link.label}
            {isActive && (
              <span className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-sage" />
            )}
          </a>
        );
      })}
    </>
  );
}
