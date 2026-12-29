"use client";

import { useTranslation } from "react-i18next";
import { profileData } from "@constants/profileData";
import { useThemeStore } from "@stores/themeStore";
import Orb from "@components/ui/Orb/Orb";

export default function HeroAvatar() {
  const { t } = useTranslation();
  const { darkMode } = useThemeStore();

  return (
    <div
      className="relative isolate min-w-0 w-[calc(100%_+_90px)] -ml-12 self-end pt-[35px] max-[1100px]:w-[calc(100%_+_50px)] max-[1100px]:-ml-[25px] max-[760px]:w-full max-[760px]:max-w-[460px] max-[760px]:mx-auto max-[760px]:mt-5 max-[760px]:justify-self-center max-[760px]:pt-[15px]"
      data-hero-avatar
    >
      {/* React Bits Orb replacing the static planetary disc and orbit ring */}
      <div
        data-hero-orb
        aria-hidden="true"
        className="pointer-events-none absolute -z-2 w-[82%] aspect-square right-[-3%] bottom-[-2%] max-[760px]:right-[-4%] max-[760px]:bottom-[-4%]"
      >
        <Orb
          colors={
            darkMode
              ? ["#a8d946", "#e8f7c0", "#1c2a0a"]
              : ["#a8d946", "#4d7c0f", "#d9f99d"]
          }
          backgroundColor={darkMode ? "#141414" : "#f4f6f0"}
          size={0.95}
          glow={darkMode ? 1.15 : 1.0}
          bleed={0.8}
          wobble={0.8}
          highlight={darkMode ? 1.15 : 0.95}
          trail={1}
          speed={0.85}
          hoverIntensity={1}
          rotateOnHover
          followCursor
          clickPulse
          intro
          opacity={darkMode ? 0.95 : 0.9}
          dpr={2}
        />
      </div>

      <img
        data-hero-portrait
        className="block relative w-full h-auto object-contain will-change-transform drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
        src={profileData.heroImage}
        srcSet="/assets/profile/hero-600.webp 600w, /assets/profile/hero.webp 1200w"
        sizes="(max-width: 760px) 100vw, 55vw"
        alt={t("hero.banner.imageAlt", "Developer Hero")}
        width={1536}
        height={1024}
        fetchPriority="high"
        decoding="async"
      />
    </div>
  );
}
