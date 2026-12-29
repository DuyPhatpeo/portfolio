"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useThemeStore } from "@stores/themeStore";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@components/providers/LanguageProvider";
import { RiSunLine, RiMoonLine } from "react-icons/ri";
import { FiMail } from "react-icons/fi";
import BubbleMenu, { type BubbleMenuItem } from "@components/ui/BubbleMenu";
import { profileData } from "@constants/profileData";
import {
  MENU_SECTIONS,
  SPY_SECTIONS,
  SECTION_SCROLL_EVENT,
  isSectionId,
  scrollToSection,
  setPendingSection,
  type SectionId,
} from "@/lib/sectionNav";

const PRIMARY = "#a8d946";
const INK = "#0a0a0a";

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
  const [isInitialEntered, setIsInitialEntered] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [mounted, setMounted] = useState(false);
  const lastScrollY = useRef(0);

  const isHome = pathname === `/${lang}` || pathname === `/${lang}/`;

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

  // Auto-hide on scroll down, reveal on scroll up
  useEffect(() => {
    let ticking = false;
    let lastDirection = "none";

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;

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

  const handleNavigate = useCallback(
    (id: SectionId) => {
      if (isHome) {
        setActiveSection(id);
        // Wait until menu unlocks body overflow before scrolling
        window.setTimeout(() => {
          if (!scrollToSection(id)) {
            window.setTimeout(() => scrollToSection(id), 220);
          }
        }, 30);
        return;
      }

      // From another route: remember the target, go home, then scroll there
      if (id !== "home") setPendingSection(id);
      router.push(`/${lang}`);
    },
    [isHome, lang, router]
  );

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

  const navItems = useMemo<BubbleMenuItem[]>(
    () =>
      MENU_SECTIONS.map((section, index) => {
        const label = t(`nav.${section}`, section);
        return {
          label: toTitleCase(label),
          href: `/${lang}`,
          ariaLabel: label,
          rotation: index === 0 || index === MENU_SECTIONS.length - 1 ? -4 : 4,
          hoverStyles: { bgColor: PRIMARY, textColor: INK },
          active: isHome && activeSection === section,
          onClick: (event) => {
            event.preventDefault();
            handleNavigate(section);
          },
        };
      }),
    [t, lang, isHome, activeSection, handleNavigate]
  );

  const menuBg = darkMode ? "#141414" : "#f4f6f0";
  const menuContentColor = darkMode ? "#f5f5f5" : "#0f140c";
  const isVisible = isInitialEntered && (showHeader || isOpen);
  const year = new Date().getFullYear();

  const navStyle: React.CSSProperties = {
    transform: isVisible ? "translateY(0)" : "translateY(-160%)",
    opacity: isVisible ? 1 : 0,
    backgroundColor: "transparent",
    transition: isInitialEntered
      ? "transform 300ms ease-out, opacity 300ms ease-out"
      : "transform 700ms cubic-bezier(0.16, 1, 0.3, 1), opacity 700ms cubic-bezier(0.16, 1, 0.3, 1)",
  };

  return (
    <BubbleMenu
      logo={
        <span className="text-2xl sm:text-[28px] md:text-[32px] font-sans font-extrabold tracking-tight leading-none whitespace-nowrap">
          {t("common.brand", "Dino Péo")}
        </span>
      }
      onLogoClick={() => handleNavigate("home")}
      items={navItems}
      menuAriaLabel={t("a11y.open_menu", "Toggle navigation menu")}
      menuBg={menuBg}
      menuContentColor={menuContentColor}
      useFixedPosition
      animationEase="back.out(1.5)"
      animationDuration={0.5}
      staggerDelay={0.12}
      onMenuClick={(open) => {
        setIsOpen(open);
        if (open) setShowHeader(true);
      }}
      style={navStyle}
      footer={
        <>
          <div className="bubble-menu-footer-meta">
            <span className="bubble-menu-footer-copy">
              © {year} {t("footer.copyright_name", "Dino Péo (Trần Duy Phát)")}
            </span>
            <span className="hidden sm:inline opacity-35" aria-hidden="true">
              •
            </span>
            <a
              href="mailto:phattranduy00@gmail.com"
              className="bubble-menu-footer-mail inline-flex items-center gap-1.5"
            >
              <FiMail className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>phattranduy00@gmail.com</span>
            </a>
          </div>

          <div className="bubble-menu-socials">
            {profileData.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="bubble-menu-social"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </>
      }
      rightControls={
        <button
          type="button"
          onClick={handleToggleDarkMode}
          aria-label={
            mounted
              ? darkMode
                ? t("theme.switch_to_light", "Switch to light mode")
                : t("theme.switch_to_dark", "Switch to dark mode")
              : t("theme.toggle", "Toggle theme")
          }
          suppressHydrationWarning
          className="w-11 h-11 rounded-lg flex items-center justify-center text-foreground hover:text-primary hover:scale-105 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="flex items-center justify-center" suppressHydrationWarning>
            {mounted ? (
              darkMode ? (
                <RiSunLine className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
              ) : (
                <RiMoonLine className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
              )
            ) : (
              <RiSunLine className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
            )}
          </span>
        </button>
      }
    />
  );
};

export default Header;
