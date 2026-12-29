"use client";

import React, { lazy, Suspense, useEffect, type ReactNode } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useThemeStore } from "@stores/themeStore";
import SeoHead from "@components/general/SeoHead";
import HeroSection from "@features/hero/HeroSetion";

const AboutSection = lazy(() => import("@features/about/AboutSection"));
const WhatIDoSection = lazy(() => import("@features/about/WhatIDoSection"));
const SkillsSection = lazy(() => import("@features/skills/SkillsSection"));
const ExperienceSection = lazy(
  () => import("@features/experience/ExperienceSection")
);
const ProjectsSection = lazy(() => import("@features/project/ProjectSecion"));
const GithubSection = lazy(() => import("@features/github/GithubSection"));
const ContactSection = lazy(() => import("@features/contact/ContactSection"));

const SECTION_IDS = [
  "about",
  "skills",
  "experience",
  "projects",
  "activity",
  "contact",
];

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

  // Support deep links / legacy routes such as /vi#about or /vi#contact
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash || !SECTION_IDS.includes(hash)) return;
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    const timers = [0, 180, 420, 800].map((delay) =>
      window.setTimeout(scrollToHash, delay)
    );
    window.addEventListener("hashchange", scrollToHash);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("hashchange", scrollToHash);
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
