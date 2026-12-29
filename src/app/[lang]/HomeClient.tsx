"use client";

import React, { lazy, Suspense, useEffect, type ReactNode } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useThemeStore } from "@stores/themeStore";
import SeoHead from "@components/general/SeoHead";
import HeroSection from "@features/hero/HeroSetion";
import {
  clearPendingSection,
  getPendingSection,
  isSectionId,
  scrollToSection,
} from "@/lib/sectionNav";

const AboutSection = lazy(() => import("@features/about/AboutSection"));
const WhatIDoSection = lazy(() => import("@features/about/WhatIDoSection"));
const SkillsSection = lazy(() => import("@features/skills/SkillsSection"));
const ExperienceSection = lazy(
  () => import("@features/experience/ExperienceSection")
);
const ProjectsSection = lazy(() => import("@features/project/ProjectSecion"));
const GithubSection = lazy(() => import("@features/github/GithubSection"));
const ContactSection = lazy(() => import("@features/contact/ContactSection"));

function SectionSlot({
  id,
  minHeight,
  children,
}: {
  id?: string;
  minHeight: number;
  children: ReactNode;
}) {
  return (
    <div id={id}>
      <Suspense
        fallback={<div style={{ minHeight }} aria-hidden="true" />}
      >
        {children}
      </Suspense>
    </div>
  );
}

export default function HomeClient() {
  const darkMode = useThemeStore((state) => state.darkMode);

  // Jump to a section after client navigation (pending) or legacy /vi#section links,
  // then strip the hash so the URL stays clean.
  useEffect(() => {
    const legacyHash = window.location.hash.replace("#", "");
    const legacyTarget =
      legacyHash && isSectionId(legacyHash) && legacyHash !== "home"
        ? legacyHash
        : null;

    if (legacyTarget) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }

    if (!getPendingSection() && !legacyTarget) return;

    const delays = [0, 180, 420, 800, 1200];
    let done = false;
    const tryScroll = (isLastAttempt: boolean) => {
      if (done) return;
      const pending = getPendingSection() ?? legacyTarget;
      if (!pending) return;
      if (scrollToSection(pending) || isLastAttempt) {
        done = true;
        clearPendingSection();
      }
    };

    const timers = delays.map((delay, index) =>
      window.setTimeout(() => tryScroll(index === delays.length - 1), delay)
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-transparent text-foreground transition-colors duration-300">
      <SeoHead page="home" path="/" />

      <main id="upper-content" className="relative z-10 flex-1">
        <div className="relative z-10">
          <HeroSection />
          <SectionSlot id="about" minHeight={720}>
            <AboutSection />
          </SectionSlot>
          <SectionSlot minHeight={760}>
            <WhatIDoSection />
          </SectionSlot>
          <SectionSlot id="skills" minHeight={900}>
            <SkillsSection />
          </SectionSlot>
          <SectionSlot id="experience" minHeight={900}>
            <ExperienceSection />
          </SectionSlot>
          <SectionSlot id="projects" minHeight={1200}>
            <ProjectsSection mode="all-list" />
          </SectionSlot>
          <SectionSlot id="activity" minHeight={480}>
            <GithubSection />
          </SectionSlot>
          <SectionSlot id="contact" minHeight={760}>
            <ContactSection />
          </SectionSlot>
        </div>
      </main>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme={darkMode ? "dark" : "light"}
      />
    </div>
  );
}
