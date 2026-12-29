export const TECH = {
  // Core
  HTML: "HTML",
  CSS: "CSS",
  JS: "JavaScript",
  TS: "TypeScript",

  // Frontend Frameworks & Libraries
  REACT: "React",
  NEXT_JS: "Next.js",
  ASTRO: "Astro",
  REACT_NATIVE: "React Native",
  EXPO: "Expo",
  FRAMER_MOTION: "Framer Motion",
  ZUSTAND: "Zustand",
  AXIOS: "Axios",
  REACT_ROUTER: "React Router",

  // Styling
  TAILWIND: "Tailwind CSS",
  NATIVEWIND: "NativeWind",
  SASS: "Sass",
  BOOTSTRAP: "Bootstrap",

  // Tools & Build
  VITE: "Vite",
  NPM: "npm",
  GIT: "Git",
  GITHUB: "GitHub",
  VSCODE: "VS Code",
  VISUAL_STUDIO: "Visual Studio",
  FIGMA: "Figma",
  VERCEL: "Vercel",

  // Backend & DB
  NODE_JS: "Node.js",
  DOTNET: ".NET",
  CSHARP: "C#",
  EXPRESS: "Express.js",
  LARAVEL: "Laravel",
  PHP: "PHP",
  NESTJS: "NestJS",
  DISCORD_JS: "Discord.js",
  MYSQL: "MySQL",
  POSTGRESQL: "PostgreSQL",
  MONGODB: "MongoDB",
  FIREBASE: "Firebase",

  // AI & Agentic Coding
  ANTIGRAVITY: "Antigravity",
  CODEX: "Codex",
  CLAUDE_CODE: "Claude Code",
} as const;

export type TechKey = keyof typeof TECH;
export type TechValue = (typeof TECH)[TechKey];

import React from "react";
import {
  SiHtml5,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiAxios,
  SiReactrouter,
  SiTailwindcss,
  SiSass,
  SiBootstrap,
  SiVite,
  SiGit,
  SiGithub,
  SiFigma,
  SiVercel,
  SiLaravel,
  SiPhp,
  SiNestjs,
  SiMysql,
  SiPostgresql,
  SiCss3,
  SiNextdotjs,
  SiAstro,
  SiNodedotjs,
  SiDiscord,
  SiMongodb,
  SiFirebase,
  SiNpm,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { DiVisualstudio } from "react-icons/di";
import { VscVscode } from "react-icons/vsc";
import {
  ExpoIcon,
  FramerMotionIcon,
  ZustandIcon,
  AntigravityIcon,
  CodexIcon,
  ClaudeCodeIcon,
  ExpressNewIcon,
  DotNetNewIcon,
} from "../components/ui/SkillIcons";

export const TECH_ICONS: Record<string, React.ElementType> = {
  [TECH.HTML]: SiHtml5,
  [TECH.CSS]: SiCss3,
  [TECH.JS]: SiJavascript,
  [TECH.TS]: SiTypescript,
  [TECH.REACT]: SiReact,
  [TECH.NEXT_JS]: SiNextdotjs,
  [TECH.ASTRO]: SiAstro,
  [TECH.REACT_NATIVE]: SiReact,
  [TECH.EXPO]: ExpoIcon,
  [TECH.FRAMER_MOTION]: FramerMotionIcon,
  [TECH.ZUSTAND]: ZustandIcon,
  [TECH.AXIOS]: SiAxios,
  [TECH.REACT_ROUTER]: SiReactrouter,
  [TECH.TAILWIND]: SiTailwindcss,
  [TECH.NATIVEWIND]: SiTailwindcss,
  [TECH.SASS]: SiSass,
  [TECH.BOOTSTRAP]: SiBootstrap,
  [TECH.VITE]: SiVite,
  [TECH.NPM]: SiNpm,
  [TECH.GIT]: SiGit,
  [TECH.GITHUB]: SiGithub,
  [TECH.VSCODE]: VscVscode,
  [TECH.FIGMA]: SiFigma,
  [TECH.VERCEL]: SiVercel,
  [TECH.NODE_JS]: SiNodedotjs,
  [TECH.LARAVEL]: SiLaravel,
  [TECH.PHP]: SiPhp,
  [TECH.NESTJS]: SiNestjs,
  [TECH.DISCORD_JS]: SiDiscord,
  [TECH.MYSQL]: SiMysql,
  [TECH.POSTGRESQL]: SiPostgresql,
  [TECH.MONGODB]: SiMongodb,
  [TECH.FIREBASE]: SiFirebase,
  [TECH.ANTIGRAVITY]: AntigravityIcon,
  [TECH.CODEX]: CodexIcon,
  [TECH.CLAUDE_CODE]: ClaudeCodeIcon,
  [TECH.DOTNET]: DotNetNewIcon,
  [TECH.VISUAL_STUDIO]: DiVisualstudio,
  [TECH.CSHARP]: TbBrandCSharp,
  [TECH.EXPRESS]: ExpressNewIcon,
};

// Official brand colors for technologies
export const TECH_BRAND_COLORS: Record<string, string> = {
  [TECH.HTML]: "#E34F26",
  [TECH.CSS]: "#1572B6",
  [TECH.JS]: "#F7DF1E",
  [TECH.TS]: "#3178C6",
  [TECH.REACT]: "#61DAFB",
  [TECH.NEXT_JS]: "#000000",
  [TECH.ASTRO]: "#FF5D01",
  [TECH.REACT_NATIVE]: "#61DAFB",
  [TECH.EXPO]: "#000020",
  [TECH.FRAMER_MOTION]: "#0055FF",
  [TECH.ZUSTAND]: "#443E38",
  [TECH.AXIOS]: "#5A29E4",
  [TECH.REACT_ROUTER]: "#CA4245",
  [TECH.TAILWIND]: "#06B6D4",
  [TECH.NATIVEWIND]: "#38BDF8",
  [TECH.SASS]: "#CC6699",
  [TECH.BOOTSTRAP]: "#7952B3",
  [TECH.VITE]: "#646CFF",
  [TECH.NPM]: "#CB3837",
  [TECH.GIT]: "#F05032",
  [TECH.GITHUB]: "#181717",
  [TECH.VSCODE]: "#007ACC",
  [TECH.FIGMA]: "#F24E1E",
  [TECH.VERCEL]: "#000000",
  [TECH.NODE_JS]: "#5FA04E",
  [TECH.LARAVEL]: "#FF2D20",
  [TECH.PHP]: "#777BB4",
  [TECH.NESTJS]: "#E0234E",
  [TECH.DISCORD_JS]: "#5865F2",
  [TECH.MYSQL]: "#4479A1",
  [TECH.POSTGRESQL]: "#4169E1",
  [TECH.MONGODB]: "#47A248",
  [TECH.FIREBASE]: "#FFA000",
  [TECH.ANTIGRAVITY]: "#4285F4",
  [TECH.CODEX]: "#10A37F",
  [TECH.CLAUDE_CODE]: "#CC785C",
  [TECH.DOTNET]: "#512BD4",
  [TECH.VISUAL_STUDIO]: "#5C2D91",
  [TECH.CSHARP]: "#9B4F96",
  [TECH.EXPRESS]: "#000000",
};

const TECH_ALIASES: Record<string, string> = {
  reactjs: TECH.REACT,
  react: TECH.REACT,
  nextjs: TECH.NEXT_JS,
  "next.js": TECH.NEXT_JS,
  javascript: TECH.JS,
  js: TECH.JS,
  typescript: TECH.TS,
  ts: TECH.TS,
  html: TECH.HTML,
  html5: TECH.HTML,
  css: TECH.CSS,
  css3: TECH.CSS,
  tailwind: TECH.TAILWIND,
  tailwindcss: TECH.TAILWIND,
  laravel: TECH.LARAVEL,
  php: TECH.PHP,
  mysql: TECH.MYSQL,
  "c#": TECH.CSHARP,
  ".net": TECH.DOTNET,
  "c# .net": TECH.DOTNET,
  "c# / .net": TECH.DOTNET,
  node: TECH.NODE_JS,
  nodejs: TECH.NODE_JS,
  "node.js": TECH.NODE_JS,
};

/** Resolve canonical technology key from a label or alias. */
export function resolveTechName(name: string): string {
  const cleanName = (name || "").trim();
  return TECH_ALIASES[cleanName.toLowerCase()] || cleanName;
}

/** Resolve canonical brand color for a technology label or alias. */
export function getTechBrandColor(name: string): string | undefined {
  return TECH_BRAND_COLORS[resolveTechName(name)];
}
