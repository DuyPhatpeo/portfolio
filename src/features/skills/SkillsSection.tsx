"use client";

import React from "react";
import SkillsGrid from "./SkillsGrid";
import { useTranslation } from "react-i18next";
import { FadeUp } from "@components/ui/FadeUp";
import ShapeWaves from "@components/ui/ShapeWaves/ShapeWaves";
import { useThemeStore } from "@stores/themeStore";

const SkillsSection: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useThemeStore();

  return (
    <section
      className="py-20 md:py-28 relative isolate overflow-hidden bg-background border-t border-border/60"
    >
      {/* ShapeWaves animated background */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <ShapeWaves
          text="</>"
          fontFamily='Space Grotesk, system-ui, sans-serif'
          fontWeight={700}
          textSize={0.52}
          shapes="mixed"
          cellSize={11}
          dotSize={0.72}
          color={darkMode ? "#5c7035" : "#8ba85c"}
          hoverColor="#a8d946"
          backgroundColor={darkMode ? "#141414" : "#f4f6f0"}
          speed={0.75}
          scale={1.2}
          contrast={1.05}
          brightness={0.44}
          flow={0.16}
          direction={35}
          fade={0.3}
          interactive
          splashRadius={42}
          splashStrength={0.4}
          glow={darkMode ? 0.4 : 0.15}
          intro
          introDuration={1.8}
          paused={false}
        />
      </div>

      {/* Soft veil so foreground content stays readable over the waves */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-background/55 via-background/10 to-background/65"
        aria-hidden="true"
      />
      {/* Localized scrim behind the heading copy */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-72 bg-[radial-gradient(ellipse_80%_65%_at_35%_15%,var(--background)_0%,transparent_78%)]"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 mb-10 sm:mb-14">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-border/50">
            <div className="flex flex-col gap-2">
              <span className="inline-flex w-fit items-center rounded-full border border-border/70 bg-background/85 px-3 py-1 font-mono text-xs font-bold text-primary tracking-widest uppercase">
                // {t("skills.eyebrow")}
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-foreground tracking-tight leading-[1.1] [text-shadow:0_1px_18px_var(--background)]">
                {t("skills.title")}
              </h2>
            </div>
            <p className="text-foreground/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-md [text-shadow:0_1px_12px_var(--background)]">
              {t("skills.description")}
            </p>
          </FadeUp>
        </div>
        <SkillsGrid />
      </div>
    </section>
  );
};

export default SkillsSection;
