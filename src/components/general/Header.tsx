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
        if (id === "home") {
          scrollToSection("home");
          return;
        }

        requestAnimationFrame(() => {
          if (!scrollToSection(id)) {
            window.setTimeout(() => scrollToSection(id), 220);
          }
        });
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

  const menuBg = darkMode ? "#141414" : "#f5f5f5";
  const menuContentColor = darkMode ? "#f5f5f5" : "#141414";
  const isVisible = isInitialEntered && (showHeader || isOpen);
  const socialSplitIndex = Math.ceil(profileData.socialLinks.length / 2);
  const leftSocialLinks = profileData.socialLinks.slice(0, socialSplitIndex);
  const rightSocialLinks = profileData.socialLinks.slice(socialSplitIndex);

  const navStyle: React.CSSProperties = {
    transform: isVisible ? "translateY(0)" : "translateY(-160%)",
    opacity: isVisible ? 1 : 0,
    transition: isInitialEntered
      ? "transform 300ms ease-out, opacity 300ms ease-out"
      : "transform 700ms cubic-bezier(0.16, 1, 0.3, 1), opacity 700ms cubic-bezier(0.16, 1, 0.3, 1)",
  };

  return (
    <BubbleMenu
      logo={
        <span className="text-base sm:text-lg font-bold tracking-tight whitespace-nowrap">
          Dino Péo
        </span>
      }
      onLogoClick={() => handleNavigate("home")}
      items={navItems}
      menuAriaLabel={lang === "vi" ? "Mở menu điều hướng" : "Toggle navigation menu"}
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
          <div className="bubble-menu-socials">
            {leftSocialLinks.map((social) => (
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

          <a
            href="mailto:phattranduy00@gmail.com"
            className="bubble-menu-footer-mail inline-flex items-center gap-2"
          >
            <FiMail className="w-4 h-4 text-primary" />
            <span>phattranduy00@gmail.com</span>
          </a>

          <div className="bubble-menu-socials">
            {rightSocialLinks.map((social) => (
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
                ? "Switch to light mode"
                : "Switch to dark mode"
              : "Toggle theme"
          }
          suppressHydrationWarning
          className="w-[52px] h-[52px] md:w-[54px] md:h-[54px] rounded-full border border-primary/25 flex items-center justify-center hover:border-primary hover:text-primary hover:scale-105 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          style={{
            background: menuBg,
            color: menuContentColor,
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.25)",
          }}
        >
          <span className="flex items-center justify-center" suppressHydrationWarning>
            {mounted ? (
              darkMode ? (
                <RiSunLine className="w-5 h-5" />
              ) : (
                <RiMoonLine className="w-5 h-5" />
              )
            ) : (
              <RiSunLine className="w-5 h-5" />
            )}
          </span>
        </button>
      }
    />
  );
};

export default Header;
