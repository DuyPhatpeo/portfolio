"use client";

import React, { useEffect, useState } from "react";
import { useThemeStore } from "@/stores/themeStore";
import DarkModeAnimation from "@/components/theme/DarkModeAnimation";
import Particles from "@/components/ui/Particles/Particles";
import ScrollToTop from "@/components/general/ScrollToTop";
import ClickSpark from "@/components/general/ClickSpark";
import Loading from "@/components/general/Loading";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { darkMode, initTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    initTheme();
    setMounted(true);
  }, [initTheme]);

  // Initial page entry / F5 preloader sweep (~360ms with guaranteed safety fallback)
  useEffect(() => {
    let isDone = false;
    const durationMs = 360;
    const startTime = performance.now();
    let rafId = 0;
    let exitTimer = 0;
    let unmountTimer = 0;

    const finish = () => {
      if (isDone) return;
      isDone = true;
      cancelAnimationFrame(rafId);
      setProgress(100);
      setIsExiting(true);
      unmountTimer = window.setTimeout(() => {
        setIsLoading(false);
      }, 150);
    };

    const tick = (now: number) => {
      if (isDone) return;
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(finish, 40);
      }
    };

    rafId = requestAnimationFrame(tick);

    // Hard fallback timeout: guarantees loading screen unmounts even if tab is in background or RAF stalls
    const hardTimeout = window.setTimeout(finish, 480);

    return () => {
      isDone = true;
      cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
      clearTimeout(unmountTimer);
      clearTimeout(hardTimeout);
    };
  }, []);

  return (
    <div className="relative isolate min-h-screen bg-transparent">
      {/* Page Loading Preloader */}
      {isLoading && <Loading progress={progress} exiting={isExiting} />}

      {/* Site-wide React Bits Particles background (lowest layer) */}
      {mounted && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 h-screen w-screen overflow-hidden pointer-events-none"
        >
          <Particles
            particleColors={
              darkMode
                ? ["#ffffff", "#a8d946"]
                : ["#2d3a22", "#65a30d"]
            }
            particleCount={220}
            particleSpread={12}
            speed={0.15}
            particleBaseSize={100}
            sizeRandomness={1}
            cameraDistance={20}
            shape="circle"
            glow={darkMode ? 0.55 : 0.25}
            twinkle={0.35}
            depthOfField={0.25}
            moveParticlesOnHover
            hoverEffect="parallax"
            particleHoverFactor={0.6}
            clickBurst
            drift="none"
            variation={3}
            intro
            opacity={darkMode ? 0.9 : 0.72}
            lightMode={!darkMode}
            pixelRatio={1.75}
          />
        </div>
      )}

      {/* Dark Mode Circular Transition Wipe */}
      {mounted && <DarkModeAnimation isDark={darkMode} />}

      {/* Click Spark Wrapper */}
      <ClickSpark
        sparkColor={darkMode ? "#ffffff" : "#18181b"}
        sparkSize={9}
        sparkRadius={15}
        sparkCount={8}
        duration={380}
      >
        <div id="app-content-root" className="relative z-10 flex flex-col min-h-screen">
          {children}
          <ScrollToTop />
        </div>
      </ClickSpark>
    </div>
  );
}
