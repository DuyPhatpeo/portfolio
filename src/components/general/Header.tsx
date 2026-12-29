"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { profileData } from "@/constants/profileData";
import { useThemeStore } from "@stores/themeStore";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@components/providers/LanguageProvider";
import { RiSunLine, RiMoonLine } from "react-icons/ri";
import { FiMail } from "react-icons/fi";
import {
  MENU_SECTIONS,
  SPY_SECTIONS,
  SECTION_SCROLL_EVENT,
  isSectionId,
  scrollToSection,
  setPendingSection,
  type SectionId,
} from "@/lib/sectionNav";

const toTitleCase = (str: string) =>
  str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const Header: React.FC = () => {
  const { darkMode, toggleDarkMode } = useThemeStore();
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const router = useRouter();
  const pathname = usePathname() || `/${lang}`;

  const [isOpen, setIsOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isInitialEntered, setIsInitialEntered] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [mounted, setMounted] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Entrance slide-down animation on initial page load
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsInitialEntered(true);
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  // Header scroll detection (auto-hide on scroll down, show on scroll up)
  useEffect(() => {
    let ticking = false;
    let lastDirection = "none";

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        setIsScrolled(currentScrollY > 30);

        if (currentScrollY <= 30) {
          setShowHeader(true);
          lastScrollY.current = currentScrollY;
        } else {
          const diff = currentScrollY - lastScrollY.current;
          const currentDirection = diff > 0 ? "down" : diff < 0 ? "up" : lastDirection;

          if (currentDirection !== lastDirection) {
            lastScrollY.current = currentScrollY;
            lastDirection = currentDirection;
          } else if (diff > 8) {
            setShowHeader(false);
            lastScrollY.current = currentScrollY;
          } else if (diff < -6) {
            setShowHeader(true);
            lastScrollY.current = currentScrollY;
          }
        }

        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = useMemo(
    () =>
      MENU_SECTIONS.map((section, index) => ({
        section,
        name: t(`nav.${section}`, section),
        rotation: index % 2 === 0 ? -4 : 4,
      })),
    [t]
  );

  const isHome = pathname === `/${lang}` || pathname === `/${lang}/`;

  // Scroll-spy: highlight the current section without writing a hash to the URL
  useEffect(() => {
    if (!isHome) {
      setActiveSection("home");
      return;
    }

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const offset = 140;
      let current: SectionId = "home";

      for (const id of SPY_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = id;
        } else {
          break;
        }
      }

      // Near the very bottom of the page, keep the last section highlighted
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        current = SPY_SECTIONS[SPY_SECTIONS.length - 1];
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateActiveSection);
    };

    const handleSectionScroll = (event: Event) => {
      const id = (event as CustomEvent<SectionId>).detail;
      if (id && isSectionId(id)) setActiveSection(id);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener(SECTION_SCROLL_EVENT, handleSectionScroll);

    const timers = [250, 800].map((delay) =>
      window.setTimeout(updateActiveSection, delay)
    );

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener(SECTION_SCROLL_EVENT, handleSectionScroll);
    };
  }, [isHome, pathname]);

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
      return next;
    });
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = "";
  }, []);

  // Keyboard navigation (Escape to close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeMenu]);

  // Clean up body overflow on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Dark mode toggle with radial wipe
  const handleToggleDarkMode = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    window.dispatchEvent(
      new CustomEvent("darkModeToggle", {
        detail: { x, y },
      })
    );

    toggleDarkMode();
  };

  const handleNavigate = useCallback(
    (id: SectionId) => {
      closeMenu();

      if (isHome) {
        setActiveSection(id);
        if (id === "home") {
          scrollToSection("home");
          return;
        }

        // Wait a frame so the menu curtain doesn't block the scroll start
        requestAnimationFrame(() => {
          if (!scrollToSection(id)) {
            // Lazy section may still be mounting
            window.setTimeout(() => scrollToSection(id), 220);
          }
        });
        return;
      }

      // From another route: remember the target, go home, then scroll there
      if (id !== "home") setPendingSection(id);
      router.push(`/${lang}`);
    },
    [closeMenu, isHome, lang, router]
  );

  return (
    <>
      <style>{`
        .bubble-pill-list {
          row-gap: 28px;
        }
        .bubble-pill-col {
          display: flex;
          justify-content: center;
          align-items: stretch;
          flex: 0 0 50%;
          box-sizing: border-box;
          padding: 0 12px;
        }
        .bubble-pill-item {
          width: 100%;
          min-height: 108px;
          height: 108px;
          padding: 0 24px;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      background-color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                      color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1) !important;
          will-change: transform, box-shadow;
        }
        @media (min-width: 900px) {
          .bubble-pill-item {
            transform: rotate(var(--pill-rot, 0deg));
          }
          .bubble-pill-item:hover {
            transform: rotate(calc(var(--pill-rot, 0deg) * 0.35)) translateY(-3px) scale(1.035) !important;
            background: #a8d946 !important;
            color: #0a0a0a !important;
            border-color: #a8d946 !important;
            box-shadow: 0 14px 35px -5px rgba(168, 217, 70, 0.4), 0 0 20px rgba(168, 217, 70, 0.25) !important;
            z-index: 10;
          }
          .bubble-pill-item:active {
            transform: rotate(var(--pill-rot, 0deg)) translateY(1px) scale(0.98) !important;
            transition-duration: 0.12s !important;
          }
        }
        @media (max-width: 899px) {
          .bubble-pill-list {
            row-gap: 14px;
            padding: 0 16px;
          }
          .bubble-pill-col {
            flex: 0 0 100% !important;
            margin-left: 0 !important;
            padding: 0;
          }
          .bubble-pill-item {
            min-height: 64px;
            height: 64px;
            padding: 0 20px;
          }
          .bubble-pill-item:hover {
            transform: translateY(-2px) scale(1.02) !important;
            background: #a8d946 !important;
            color: #0a0a0a !important;
            border-color: #a8d946 !important;
            box-shadow: 0 10px 25px -4px rgba(168, 217, 70, 0.35) !important;
          }
          .bubble-pill-item:active {
            transform: translateY(1px) scale(0.98) !important;
            transition-duration: 0.12s !important;
          }
        }
        .header-social-item {
          transition: opacity 0.25s ease, color 0.25s ease;
        }
        .header-social-list:hover .header-social-item:not(:hover) {
          opacity: 0.35;
        }
      `}</style>

      {/* Full-Width Header Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 w-full z-[200] transition-[transform,opacity,background-color,border-color] ${
          !isInitialEntered
            ? "duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]"
            : "duration-300 ease-out"
        } pointer-events-none ${
          isInitialEntered && (showHeader || isOpen)
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        } ${
          isScrolled && !isOpen
            ? "bg-white/80 dark:bg-[#141414]/80 backdrop-blur-md border-b border-[#0a0a0a]/10 dark:border-primary/10 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between">
          {/* Left Brand: Clean text only, no capsule background, no logo image */}
          <div className="pointer-events-auto">
            <button
              onClick={() => handleNavigate("home")}
              aria-label="Homepage"
              className="group inline-flex items-center py-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg select-none"
            >
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                Dino Péo
              </span>
            </button>
          </div>

          {/* Right Bubble: Controls Capsule (Theme Toggle + Staggered Menu Button) */}
          <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5">
            {/* Theme Toggle Button */}
            <button
              onClick={handleToggleDarkMode}
              aria-label={mounted ? (darkMode ? "Switch to light mode" : "Switch to dark mode") : "Toggle theme"}
              suppressHydrationWarning
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-card/85 backdrop-blur-xl border border-primary/25 shadow-[0_4px_20px_rgba(0,0,0,0.35)] flex items-center justify-center text-foreground hover:text-primary transition-all duration-300 hover:border-primary/70 hover:shadow-[0_0_16px_rgba(168,217,70,0.3)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="flex items-center justify-center transition-transform duration-200" suppressHydrationWarning>
                {mounted ? (
                  darkMode ? (
                    <RiSunLine className="w-4 h-4 sm:w-5 sm:h-5" />
                  ) : (
                    <RiMoonLine className="w-4 h-4 sm:w-5 sm:h-5" />
                  )
                ) : (
                  <RiSunLine className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </span>
            </button>

            {/* Staggered Menu Toggle Button */}
            <button
              onClick={toggleMenu}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="inline-flex items-center gap-2.5 h-10 sm:h-11 px-4 sm:px-5 rounded-full bg-card/85 backdrop-blur-xl border border-primary/25 shadow-[0_4px_20px_rgba(0,0,0,0.35)] text-foreground hover:text-primary transition-all duration-300 hover:border-primary/70 hover:shadow-[0_0_20px_rgba(168,217,70,0.3)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {/* Rolling Text (StaggeredMenu style) */}
              <span className="relative inline-block h-[1.1em] overflow-hidden whitespace-nowrap text-xs font-mono font-semibold uppercase tracking-wider text-current">
                <span
                  className={`flex flex-col leading-none transition-transform duration-300 ease-out ${
                    isOpen ? "-translate-y-1/2" : "translate-y-0"
                  }`}
                >
                  <span className="block h-[1.1em] leading-none">MENU</span>
                  <span className="block h-[1.1em] leading-none">
                    {lang === "vi" ? "ĐÓNG" : "CLOSE"}
                  </span>
                </span>
              </span>

              {/* Animated Plus-Cross Icon (StaggeredMenu style) */}
              <span
                className={`relative w-3.5 h-3.5 shrink-0 inline-flex items-center justify-center transition-transform duration-300 ${
                  isOpen ? "rotate-45" : "rotate-0"
                } text-current`}
                aria-hidden="true"
              >
                <span className="absolute left-1/2 top-1/2 w-full h-[2px] bg-current rounded-full -translate-x-1/2 -translate-y-1/2" />
                <span
                  className={`absolute left-1/2 top-1/2 w-full h-[2px] bg-current rounded-full -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ${
                    isOpen ? "rotate-0" : "rotate-90"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Staggered Multi-Layer Curtain Prelayers (Staggered Menu Concept) */}
      <div
        className={`fixed inset-0 pointer-events-none z-[250] overflow-hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      >
        <div
          className={`absolute top-0 right-0 h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#a8d946] dark:bg-[#2a3a1a] ${isOpen ? "translate-x-0 delay-0" : "translate-x-full delay-[100ms]"}`}
        />
        <div
          className={`absolute top-0 right-0 h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#0a0a0a] dark:bg-[#171717] ${isOpen ? "translate-x-0 delay-[60ms]" : "translate-x-full delay-[50ms]"}`}
        />
        <div
          className={`absolute top-0 right-0 h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#f5f5f5] dark:bg-[#141414] ${isOpen ? "translate-x-0 delay-[120ms]" : "translate-x-full delay-0"}`}
        />
      </div>

      {/* Main Staggered + Bubble Menu Overlay Panel */}
      <div
        id="bubble-staggered-panel"
        className={`fixed inset-0 z-[260] backdrop-blur-2xl flex flex-col justify-between overflow-y-auto select-none border-l transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#f5f5f5]/98 text-[#0a0a0a] border-[#0a0a0a]/15 dark:bg-[#141414]/96 dark:text-neutral-100 dark:border-primary/20 ${
          isOpen
            ? "translate-x-0 pointer-events-auto delay-[180ms]"
            : "translate-x-full pointer-events-none delay-0"
        }`}
        aria-hidden={!isOpen}
      >
        {/* Top Bar inside panel */}
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between shrink-0">
          <button
            onClick={() => handleNavigate("home")}
            aria-label="Homepage"
            className="group inline-flex items-center py-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg select-none"
          >
            <span
              className="text-xl sm:text-2xl font-bold tracking-tight transition-colors text-[#0a0a0a] dark:text-neutral-100 group-hover:text-primary"
            >
              Dino Péo
            </span>
          </button>

          <button
            onClick={closeMenu}
            aria-label="Close navigation"
            className="inline-flex items-center gap-2.5 h-10 sm:h-11 px-4 sm:px-5 rounded-full backdrop-blur-md font-mono text-xs uppercase font-semibold tracking-wider transition-all duration-200 cursor-pointer bg-[#0a0a0a] text-[#a8d946] border border-[#0a0a0a] hover:bg-[#1f1f1f] dark:bg-white/5 dark:border-primary/30 dark:text-primary dark:hover:bg-primary/20 dark:hover:border-primary"
          >
            <span>{lang === "vi" ? "ĐÓNG" : "CLOSE"}</span>
            <span className="relative w-3.5 h-3.5 inline-flex items-center justify-center">
              <span className="absolute w-full h-[2px] bg-current rounded-full rotate-45" />
              <span className="absolute w-full h-[2px] bg-current rounded-full -rotate-45" />
            </span>
          </button>
        </div>

        {/* Center: Bubble Menu Pills Grid (Bubble Menu Concept) */}
        <div className="max-w-5xl mx-auto w-full px-4 sm:px-8 py-8 sm:py-12 flex-1 flex flex-col justify-center items-center">
          <nav className="w-full max-w-[760px] mx-auto">
            <ul className="bubble-pill-list list-none m-0 p-0 flex flex-wrap justify-center w-full">
              {navItems.map((item, index) => {
                const isActive = isHome && activeSection === item.section;
                return (
                  <li
                    key={item.section}
                    role="none"
                    style={{
                      transitionDelay: isOpen ? `${180 + index * 55}ms` : "0ms",
                    }}
                    className={`bubble-pill-col transition-all duration-500 ease-out ${
                      isOpen
                        ? "opacity-100 translate-y-0 scale-100"
                        : "opacity-0 translate-y-6 scale-90 pointer-events-none"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleNavigate(item.section)}
                      aria-current={isActive ? "true" : undefined}
                      style={
                        {
                          "--pill-rot": `${item.rotation}deg`,
                        } as React.CSSProperties
                      }
                      className={`bubble-pill-item group w-full rounded-full border flex items-center justify-center backdrop-blur-xl cursor-pointer will-change-transform ${
                        isActive
                          ? "bg-[#0a0a0a] border-2 border-[#0a0a0a] text-[#a8d946] shadow-[0_8px_24px_rgba(10,10,10,0.25)] dark:bg-primary/20 dark:border-primary dark:text-primary dark:shadow-[0_0_24px_rgba(168,217,70,0.3)] dark:ring-1 dark:ring-primary/40"
                          : "bg-white border-2 border-[#0a0a0a]/15 text-[#0a0a0a] hover:border-[#0a0a0a] shadow-[0_4px_16px_rgba(0,0,0,0.08)] dark:bg-[#171717]/90 dark:border-primary/20 dark:text-neutral-100 dark:hover:border-primary/50 dark:shadow-[0_6px_20px_rgba(0,0,0,0.4)]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 sm:gap-3.5 will-change-transform transition-transform duration-300 ease-out group-hover:scale-105">
                        {/* Active Route Indicator Dot */}
                        <span
                          className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ease-out ${
                            isActive
                              ? "bg-[#a8d946] dark:bg-primary opacity-100 scale-100 dark:shadow-[0_0_10px_rgba(168,217,70,1)]"
                              : "opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 group-hover:bg-[#0a0a0a] dark:group-hover:bg-primary"
                          }`}
                        />
                        <span className="text-xl sm:text-2xl md:text-3xl font-sans font-bold tracking-tight">
                          {toTitleCase(item.name)}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Bottom: Staggered Socials & Contact Bar (Staggered Menu Concept) */}
        <div
          className="w-full px-4 sm:px-6 md:px-8 lg:px-12 pb-6 sm:pb-8 pt-4 shrink-0 border-t border-[#0a0a0a]/10 dark:border-white/10"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Socials List with Hover Isolation */}
            <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
              <span
                className="text-xs font-mono uppercase tracking-wider font-semibold mr-1 text-[#0a0a0a] dark:text-primary"
              >
                Socials:
              </span>
              <ul className="header-social-list list-none m-0 p-0 flex items-center gap-2 sm:gap-3 flex-wrap">
                {profileData.socialLinks.map((social, idx) => (
                  <li key={idx} className="header-social-item">
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-colors bg-white border border-[#0a0a0a]/15 text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#a8d946] shadow-sm dark:bg-white/5 dark:border-white/10 dark:hover:border-primary/50 dark:text-neutral-300 dark:hover:text-primary"
                    >
                      {social.icon}
                      <span>{social.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Email Contact link */}
            <div
              className="flex items-center gap-4 text-xs font-mono text-[#0a0a0a]/70 dark:text-neutral-400"
            >
              <a
                href="mailto:phattranduy00@gmail.com"
                className="inline-flex items-center gap-1.5 transition-colors text-[#0a0a0a] hover:text-[#0a0a0a] font-semibold dark:text-neutral-300 dark:hover:text-primary"
              >
                <FiMail className="w-3.5 h-3.5 text-primary" />
                <span>phattranduy00@gmail.com</span>
              </a>
              <span className="hidden md:inline text-neutral-500">•</span>
              <span className="hidden md:inline">© {new Date().getFullYear()} Dino Péo</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
