"use client";

import { useRef, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { profileData } from "@constants/profileData";
import { useThemeStore } from "@stores/themeStore";
import { gsap, useGSAP, ScrollTrigger } from "@lib/gsap";
import GradientText from "@components/ui/GradientText";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  const { darkMode } = useThemeStore();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const githubHref =
    profileData.socialLinks.find((l) => l.name.toLowerCase() === "github")
      ?.href || "https://github.com/DuyPhatpeo";

  // Keep ScrollTrigger bounds synced when client navigation or lazy sections change page height
  useEffect(() => {
    if (!mounted) return;

    let rafId = 0;
    const scheduleRefresh = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    const observer = new ResizeObserver(scheduleRefresh);
    observer.observe(document.body);
    const timer = window.setTimeout(scheduleRefresh, 250);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [mounted, pathname]);

  // GSAP scroll scrub: wordmark scales up & fades in when scrolling into view, shrinks & fades out when scrolling away
  useGSAP(
    () => {
      if (!mounted || !wordmarkRef.current || !footerRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          wordmarkRef.current,
          {
            scale: 0.72,
            opacity: 0.2,
            y: 50,
          },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 95%",
              end: "bottom bottom",
              scrub: 1.2,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(wordmarkRef.current, { scale: 1, opacity: 1, y: 0 });
      });
    },
    { scope: footerRef, dependencies: [mounted, pathname], revertOnUpdate: true }
  );

  return (
    <footer
      ref={footerRef}
      className="relative z-20 overflow-hidden border-t border-border/60 bg-transparent"
    >
      {/* Row 1: Grand oversized wordmark signature (full-width padded, scroll-driven scale & opacity) */}
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 pt-8 sm:pt-12 md:pt-14 pb-5 sm:pb-7 overflow-x-clip flex justify-center items-center">
        <div
          ref={wordmarkRef}
          className="w-full flex justify-center items-center will-change-transform origin-center select-none"
        >
          <button
            suppressHydrationWarning
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-block text-[15.5vw] sm:text-[14.5vw] md:text-[14vw] lg:text-[14.5vw] xl:text-[190px] 2xl:text-[220px] leading-[1.15] font-sans font-extrabold uppercase tracking-tight whitespace-nowrap cursor-pointer hover:opacity-90 transition-opacity duration-300"
            aria-label={t("common.scroll_top", "Back to top")}
          >
            <GradientText
              colors={
                mounted && !darkMode
                  ? ["#3f6212", "#65a30d", "#a8d946", "#4d7c0f"]
                  : ["#a8d946", "#e8f5c8", "#4ade80", "#a8d946"]
              }
              animationSpeed={6}
              variant="flow"
              glow={mounted && !darkMode ? 0.14 : 0.3}
              followPointer={true}
            >
              {t("hero.title", "DINO PÉO")}
            </GradientText>
          </button>
        </div>
      </div>

      {/* Row 2: Split copyright & socials bar (shares the footer surface for a seamless backdrop) */}
      <div className="w-full border-t border-border/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-5 sm:py-6 flex flex-col-reverse sm:flex-row items-center justify-between gap-4 sm:gap-6">
          {/* Left: Copyright */}
          <p className="text-xs sm:text-sm text-muted-foreground font-mono text-center sm:text-left">
            © {year}{" "}
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground font-medium hover:text-primary transition-colors underline underline-offset-4 decoration-border/60 hover:decoration-primary"
            >
              {t("footer.copyright_name", "Dino Peo (Tran Duy Phat)")}
            </a>
          </p>

          {/* Right: Social icons row */}
          <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap justify-center sm:justify-end">
            {profileData.socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.name}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-border/80 bg-card hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/60 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-2xs"
              >
                <span className="text-base sm:text-lg" aria-hidden="true">
                  {link.icon}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
