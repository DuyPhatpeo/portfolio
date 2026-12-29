"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { RiGithubFill } from "react-icons/ri";
import GitHubActivity from "@components/ui/GitHubActivity";
import GradientASCII from "@components/ui/GradientASCII/GradientASCII";
import { profileData } from "@constants/profileData";
import { useThemeStore } from "@stores/themeStore";

const GithubSection: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useThemeStore();

  const githubLink =
    profileData.socialLinks.find((l) => l.name.toLowerCase() === "github")
      ?.href || "https://github.com/DuyPhatpeo";
  const username = "DuyPhatpeo";

  return (
    <section
      id="activity"
      className="py-20 md:py-28 relative isolate overflow-hidden bg-background border-t border-border/70"
    >
      {/* GradientASCII animated background */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <GradientASCII
          colors={
            darkMode
              ? ["#2b3a14", "#5f8424", "#a8d946", "#e8f8bc"]
              : ["#f4f6f0", "#d9edc0", "#a8d946", "#4d7c0f"]
          }
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={16}
          density={0.78}
          glyphOpacity={darkMode ? 0.6 : 0.44}
          gradientOpacity={darkMode ? 0.55 : 0.28}
          glow={darkMode ? 0.45 : 0.16}
          depthOfField={0.12}
          flicker={0.25}
          softness={0.55}
          scale={1.1}
          flow={0.6}
          speed={0.8}
          grain={0.06}
          variation={2}
          mouseInteraction
          scrambleRadius={0.1}
          clickEffect="wave"
          intro
          lightMode={!darkMode}
        />
      </div>

      {/* Soft veil so foreground content stays readable over the ASCII glow */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-background/60 via-background/10 to-background/70"
        aria-hidden="true"
      />
      {/* Localized scrim behind the heading copy */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-72 bg-[radial-gradient(ellipse_75%_60%_at_50%_20%,var(--background)_0%,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 relative z-10">
        {/* Modern Centered Command-Center Section Header */}
        <motion.div
          className="mb-12 sm:mb-16 flex flex-col items-center text-center max-w-2xl mx-auto gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background/85 border border-border/70 font-mono text-xs text-primary font-medium tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span>{t("activity.eyebrow")}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-foreground tracking-tight leading-[1.1] [text-shadow:0_1px_18px_var(--background)]">
            {t("activity.title")}
          </h2>
          <p className="text-foreground/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl text-balance [text-shadow:0_1px_12px_var(--background)]">
            {t("activity.description")}
          </p>
        </motion.div>

        {/* GitHub Activity Panel & Profile Link */}
        <div className="flex flex-col items-center justify-center gap-6 sm:gap-8">
          <div className="w-full flex flex-col items-center">
            <span className="sm:hidden text-xs font-mono text-muted-foreground mb-2 flex items-center gap-1.5">
              ← {t("common.scroll_hint", "Swipe horizontally to view")} →
            </span>

            <motion.div
              className="w-full flex justify-center items-center overflow-x-auto py-1"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
            >
              <GitHubActivity
                username={username}
                accent={
                  darkMode
                    ? undefined
                    : ["#d9f09f", "#a8d946", "#65a30d", "#3f6212"]
                }
                label={t("activity.top_contributions")}
                showMonths={true}
                months={12}
                className="mx-auto shadow-[0_18px_45px_rgba(20,30,12,0.08)] dark:shadow-2xl border-primary/25"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            className="w-full sm:w-auto flex justify-center"
          >
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 min-h-12 px-7 py-3 rounded-full bg-card border border-border hover:border-primary/60 text-foreground hover:text-primary transition-colors duration-200 font-medium text-base w-full sm:w-auto"
            >
              <RiGithubFill className="size-5 text-primary transition-colors shrink-0" aria-hidden="true" />
              <span>{t("activity.view_github")}</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GithubSection;
