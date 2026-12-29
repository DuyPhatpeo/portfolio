import React from "react";
import { useTranslation } from "react-i18next";
import { FiLayers, FiUser } from "react-icons/fi";

interface HeroButtonsProps {
  scrollToSection?: (sectionId: string) => void;
}

const HeroButtons: React.FC<HeroButtonsProps> = ({ scrollToSection }) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center gap-4 mt-8">
      {/* Primary Action Button: View My Work */}
      <button
        onClick={() => (scrollToSection ? scrollToSection("projects") : null)}
        className="group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm sm:text-base tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 hover:shadow-[0_0_24px_rgba(168,217,70,0.45)] cursor-pointer"
        aria-label={t("hero.banner.work", "View My Work")}
      >
        <FiLayers className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
        <span>{t("hero.banner.work", "View My Work")}</span>
      </button>

      {/* Secondary Action Button: About Me */}
      <button
        onClick={() => (scrollToSection ? scrollToSection("about") : null)}
        className="group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-card hover:bg-muted border border-border hover:border-primary/60 text-foreground hover:text-primary font-semibold text-sm sm:text-base tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        aria-label={t("nav.about", "About Me")}
      >
        <FiUser className="w-4.5 h-4.5 text-primary shrink-0" aria-hidden="true" />
        <span>{t("nav.about", "About Me")}</span>
      </button>
    </div>
  );
};

export default HeroButtons;
