"use client";

import React, { useState, useEffect, useRef } from "react";
import { gsap, useGSAP } from "@lib/gsap";
import { useTranslation } from "react-i18next";
import { profileData } from "@constants/profileData";
import { ArrowUpRight } from "lucide-react";
import { useThemeStore } from "@stores/themeStore";
import ProfileCard from "@components/ui/ProfileCard";
import ScrollReveal from "@components/ui/ScrollReveal";
import { HighlightText } from "@animate-ui/react/primitives/texts/highlight";

const AboutSection: React.FC = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const { darkMode } = useThemeStore();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const blocks = gsap.utils.toArray<HTMLElement>("[data-about-reveal]");
        blocks.forEach((el, idx) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              delay: idx * 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                end: "bottom 12%",
                toggleActions: "play reverse play reverse",
                invalidateOnRefresh: true,
              },
            }
          );
        });
      });
    },
    { scope: sectionRef }
  );

  // Typewriter effect for developer roles
  const roles =
    (t("hero.roles", { returnObjects: true }) as string[]) || profileData.roles;
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typeSpeed, setTypeSpeed] = useState(110);

  useEffect(() => {
    const currentFullText = roles[currentRoleIndex % roles.length] || "";
    const timer = setTimeout(() => {
      if (isDeleting) {
        setDisplayedRole(currentFullText.substring(0, displayedRole.length - 1));
        setTypeSpeed(45);
      } else {
        setDisplayedRole(currentFullText.substring(0, displayedRole.length + 1));
        setTypeSpeed(100);
      }

      if (!isDeleting && displayedRole === currentFullText) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && displayedRole === "") {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, currentRoleIndex, typeSpeed, roles]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-card/55 py-20 md:py-28 border-y border-border/70"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 w-full">
        {/* Equal-height 2-column split (items-stretch guarantees identical top & bottom edges) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: React Bits Holographic 3D Tilt Profile Card */}
          <div
            className="order-last lg:order-first lg:col-span-5 flex relative z-10"
            data-about-reveal
          >
            <div className="relative w-full flex items-center justify-center py-2 sm:py-4">
              <ProfileCard
                avatarUrl={profileData.avatar || profileData.heroImage}
                miniIcon={
                  <img
                    src="/assets/icons/icon-192.png"
                    alt="Dino Péo"
                    className="w-full h-full object-contain select-none"
                    draggable={false}
                  />
                }
                name={profileData.name}
                title=""
                handle="DuyPhatpeo"
                status={t("about.status", "Available for work")}
                statusColor="#a8d946"
                contactText=""
                showUserInfo={true}
                theme={darkMode ? "dark" : "light"}
                radius={22}
                holo={0.35}
                glare={0.25}
                enableTilt={true}
                tiltStrength={14}
                imageFit="contain"
                className="mx-auto"
              />
            </div>
          </div>

          {/* Right Column: Structured Bio (ScrollReveal) + Flush Bottom Action Bar */}
          <div className="order-first lg:order-last lg:col-span-7 flex flex-col justify-between z-10 py-1">
            <div>
              <div className="mb-2.5">
                <ScrollReveal
                  as="p"
                  mode="enter"
                  effect="rise"
                  splitBy="words"
                  duration={0.75}
                  stagger={0.05}
                  baseOpacity={0.15}
                  baseOffset={10}
                  baseRotation={0}
                  blurStrength={4}
                  containerClassName="scroll-reveal--plain text-muted-foreground font-mono text-base sm:text-lg"
                  textClassName="scroll-reveal-text--inherit"
                >
                  {t("hero.banner.greeting", "Hello, I'm")}
                </ScrollReveal>
              </div>

              {/* Main Name Heading with Animate UI HighlightText */}
              <ScrollReveal
                as="div"
                mode="enter"
                effect="rise"
                duration={0.85}
                baseOpacity={0.1}
                baseOffset={16}
                baseRotation={0}
                blurStrength={5}
                containerClassName="scroll-reveal--plain"
                textClassName="scroll-reveal-text--inherit"
              >
                <h2
                  id="about-heading"
                  className="text-4xl sm:text-5xl md:text-[54px] font-sans font-bold tracking-tight text-foreground leading-[1.12] mb-3.5 flex flex-wrap items-baseline gap-x-3 gap-y-1"
                >
                  <HighlightText
                    text={profileData.name}
                    className="bg-linear-to-r from-primary/30 via-primary/50 to-primary/20 dark:from-primary/25 dark:via-primary/45 dark:to-primary/15 text-foreground px-2 py-0.5 rounded-lg"
                    inView
                    delay={150}
                    transition={{ duration: 1.6, ease: "easeInOut" }}
                  />
                  <span className="text-2xl sm:text-3xl font-normal text-muted-foreground inline-block">
                    (Trần Duy Phát)
                  </span>
                </h2>
              </ScrollReveal>

              {/* Dynamic Role */}
              <div className="mb-6">
                <ScrollReveal
                  as="div"
                  mode="enter"
                  effect="rise"
                  duration={0.85}
                  baseOpacity={0.1}
                  baseOffset={14}
                  baseRotation={0}
                  blurStrength={4}
                  containerClassName="scroll-reveal--plain"
                  textClassName="scroll-reveal-text--inherit"
                >
                  <div className="inline-flex items-center min-h-[36px] font-mono font-semibold text-lg sm:text-xl md:text-2xl px-3 py-1 rounded-lg text-[#0a0a0a] bg-primary dark:bg-transparent dark:text-primary dark:px-0 dark:py-0 transition-all duration-300">
                    <span>{displayedRole}</span>
                    <span
                      className="inline-block w-0.5 h-5 sm:h-6 bg-current ml-2"
                      aria-hidden="true"
                    />
                  </div>
                </ScrollReveal>
              </div>

              <ScrollReveal
                as="p"
                mode="enter"
                effect="rise"
                splitBy="words"
                duration={0.85}
                stagger={0.035}
                baseOpacity={0.15}
                baseOffset={12}
                baseRotation={0}
                blurStrength={4}
                containerClassName="scroll-reveal--plain text-foreground/95 text-lg sm:text-xl leading-relaxed max-w-[54ch]"
                textClassName="scroll-reveal-text--inherit"
              >
                {t(
                  "hero.description_full",
                  "I create modern, responsive and user-friendly websites and digital experiences that help brands grow and make a lasting impression."
                )}
              </ScrollReveal>
            </div>

            {/* Bottom Action & Social Bar aligned flush with the bottom of the portrait card */}
            <div className="pt-7 mt-8 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={profileData.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-primary text-primary-foreground hover:opacity-95 font-semibold text-sm sm:text-base tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 hover:shadow-[0_0_24px_rgba(168,217,70,0.45)] cursor-pointer"
                >
                  <span>{t("hero.banner.resume", "View Résumé")}</span>
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  aria-label={t("nav.contact", "Contact")}
                  className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-card hover:bg-muted border border-border hover:border-primary/60 text-foreground hover:text-primary font-semibold text-sm sm:text-base tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <span>{t("nav.contact", "Contact")}</span>
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>

              {/* Social Links Row */}
              <div className="flex items-center gap-2.5">
                {profileData.socialLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={link.name}
                    aria-label={link.name}
                    className="w-11 h-11 rounded-full flex items-center justify-center bg-card border border-border hover:border-primary/60 text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
