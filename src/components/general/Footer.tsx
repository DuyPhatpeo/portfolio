"use client";

import { useRef, useState, useEffect } from "react";
import { profileData } from "@constants/profileData";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";
import { useLanguage } from "@components/providers/LanguageProvider";
import { useThemeStore } from "@stores/themeStore";
import { motion } from "framer-motion";
import GradientText from "@components/ui/GradientText";

const Footer = () => {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const { darkMode } = useThemeStore();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const githubHref =
    profileData.socialLinks.find((l) => l.name.toLowerCase() === "github")
      ?.href || "https://github.com/DuyPhatpeo";

  const handleNavigate = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (id === "home") router.push(`/${lang}`);
    else if (id === "about") router.push(`/${lang}/about`);
    else if (id === "projects") router.push(`/${lang}/projects`);
    else if (id === "contact") router.push(`/${lang}/contact`);
    else router.push(`/${lang}#${id}`);
  };

  return (
    <footer
      ref={footerRef}
      className="relative z-20 overflow-hidden border-t border-border bg-card/90 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-12 pt-14 md:pt-20 pb-8 md:pb-12">
        {/* Editorial Oversized Brand Wordmark */}
        <div className="pt-4 pb-8 sm:pt-10 sm:pb-14 text-center overflow-hidden flex justify-center items-end">
          <motion.button
            suppressHydrationWarning
            onClick={() => {
              if (typeof window !== "undefined" && window.location.pathname === `/${lang}`) {
                window.scrollTo({ top: 0, behavior: "smooth" });
              } else {
                router.push(`/${lang}`);
              }
            }}
            initial={{ y: 36, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block will-change-transform text-[16vw] sm:text-[15vw] md:text-[14vw] lg:text-[14.5vw] xl:text-[185px] leading-[0.92] font-sans font-extrabold uppercase tracking-tight whitespace-nowrap cursor-pointer hover:opacity-90 transition-opacity duration-300"
          >
            <GradientText
              colors={
                mounted && !darkMode
                  ? ["#141414", "#3f6212", "#65a30d", "#141414"]
                  : ["#a8d946", "#e8f5c8", "#4ade80", "#a8d946"]
              }
              animationSpeed={6}
              variant="flow"
              glow={mounted && !darkMode ? 0.15 : 0.3}
              followPointer={true}
            >
              {profileData.logo}
            </GradientText>
          </motion.button>
        </div>

        {/* Bottom Metadata Row */}
        <div className="flex flex-col items-center text-center md:grid md:grid-cols-3 md:items-center md:text-left gap-6 pt-8 pb-4 border-t border-border">
          <div className="flex flex-col items-center md:items-start">
            <button
              onClick={(e) => handleNavigate(e, "contact")}
              className="text-base sm:text-lg font-medium text-foreground underline underline-offset-4 decoration-border hover:decoration-primary hover:text-primary transition-colors cursor-pointer"
            >
              {t("footer.contact_label")}
            </button>
            <p className="text-sm sm:text-base text-muted-foreground mt-2 whitespace-nowrap">
              © {year}{" "}
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground font-medium underline underline-offset-4 decoration-border hover:decoration-primary hover:text-primary transition-colors"
              >
                Dino Péo (Trần Duy Phát)
              </a>
            </p>
          </div>

          <div className="flex flex-col items-center">
            <a
              href="mailto:phattranduy00@gmail.com"
              className="text-base sm:text-lg font-mono text-foreground underline underline-offset-4 decoration-border hover:decoration-primary hover:text-primary transition-colors"
            >
              phattranduy00@gmail.com
            </a>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2.5 md:justify-self-end">
            <span className="text-sm sm:text-base font-mono text-muted-foreground">
              {t("footer.follow")}
            </span>
            <div className="flex items-center gap-2">
              {profileData.socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="w-10 h-10 rounded-full border border-border/80 bg-card/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                >
                  <span aria-hidden="true">{link.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
