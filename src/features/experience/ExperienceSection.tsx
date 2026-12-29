"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import TechIcon from "@components/ui/TechIcon";
import { getTechBrandColor } from "@constants/technologies";
import ScrollStack, {
  ScrollStackItem,
} from "@components/ui/ScrollStack/ScrollStack";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  summary?: string;
  tech: string;
}

const ExperienceSection: React.FC = () => {
  const { t } = useTranslation();
  const items = t("experience.items", {
    returnObjects: true,
  }) as ExperienceItem[];

  if (!items || items.length === 0) return null;

  return (
    <section
      className="pt-20 md:pt-28 pb-20 md:pb-32 relative bg-transparent border-t border-border/60"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 relative z-10 w-full">
        {/* Modern Timeline Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: false, amount: 0.2 }}
          className="mb-14 sm:mb-18 flex flex-col gap-4"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs sm:text-sm font-semibold text-primary tracking-widest uppercase">
              // {t("experience.eyebrow")}
            </span>
            <div className="h-px flex-1 bg-border/60" />
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>{t("experience.active_label")}</span>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold text-foreground tracking-tight leading-[1.1]">
              {t("experience.title")}
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
              {t("experience.description")}
            </p>
          </div>
        </motion.div>

        {/* Stacked Experience Cards */}
        <ScrollStack
          useWindowScroll
          itemDistance={64}
          itemStackDistance={32}
          baseScale={0.92}
        >
          {items.map((item, i) => {
            const techList = item.tech
              ? item.tech.split(",").map((s) => s.trim())
              : [];
            return (
              <ScrollStackItem
                key={i}
                itemClassName="bg-card/95 sm:bg-popover/90 sm:backdrop-blur-md border border-border flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-10"
              >
                {/* Left: Period, Employment Type & Role */}
                <div className="flex flex-col lg:w-3/5">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-base sm:text-lg text-primary mb-3.5">
                    <span>{item.period}</span>
                    <span className="text-border">·</span>
                    <span className="text-muted-foreground">{item.type}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold tracking-tight text-foreground leading-snug">
                    {item.role}
                  </h3>

                  {item.summary && (
                    <p className="mt-3.5 max-w-[52ch] text-lg sm:text-xl text-muted-foreground leading-relaxed">
                      {item.summary}
                    </p>
                  )}
                </div>

                {/* Right: Company & Tech Stack */}
                <div className="lg:w-2/5 flex flex-col lg:items-end text-left lg:text-right gap-3.5">
                  <div className="text-xl sm:text-2xl md:text-3xl font-medium text-foreground/95 tracking-tight">
                    {item.company}
                  </div>

                  {techList.length > 0 && (
                    <div className="flex flex-wrap lg:justify-end gap-2 max-w-md">
                      {techList
                        .filter((tech) => !tech.toLowerCase().includes("rest"))
                        .map((tech) => {
                          const brandColor = getTechBrandColor(tech);
                          return (
                            <span
                              key={tech}
                              style={
                                {
                                  "--pill-accent": brandColor ?? "var(--primary)",
                                } as React.CSSProperties
                              }
                              className="group/tech inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-border/50 bg-muted text-muted-foreground font-mono text-xs sm:text-sm hover:text-foreground hover:border-[color-mix(in_srgb,var(--pill-accent)_55%,transparent)] hover:bg-[color-mix(in_srgb,var(--pill-accent)_12%,transparent)] transition-all duration-200"
                            >
                              <TechIcon
                                name={tech}
                                className="w-3.5 h-3.5"
                                monochrome
                                colorOnHover
                              />
                              <span>{tech}</span>
                            </span>
                          );
                        })}
                    </div>
                  )}
                </div>
              </ScrollStackItem>
            );
          })}
        </ScrollStack>
      </div>
    </section>
  );
};

export default ExperienceSection;
