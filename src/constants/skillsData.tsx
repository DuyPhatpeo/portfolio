import { TbBrandCSharp } from "react-icons/tb";
import type { Skill } from "../types/data";
import {
  CssNewIcon,
  FirebaseIcon,
  MongoDbIcon,
  NextJsIcon,
  NodeJsIcon,
  DotNetNewIcon,
} from "../components/ui/SkillIcons";
import { TECH } from "./technologies";

export const skills: Skill[] = [
  // ===== Frontend =====
  {
    name: TECH.REACT,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    url: "https://react.dev/",
    category: "frontend",
  },
  {
    name: TECH.NEXT_JS,
    icon: NextJsIcon,
    url: "https://nextjs.org/",
    category: "frontend",
  },
  {
    name: TECH.TS,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    url: "https://www.typescriptlang.org/",
    category: "frontend",
  },
  {
    name: TECH.JS,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    category: "frontend",
  },
  {
    name: TECH.TAILWIND,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    url: "https://tailwindcss.com/",
    category: "frontend",
  },
  {
    name: TECH.HTML,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    category: "frontend",
  },
  {
    name: TECH.CSS,
    icon: CssNewIcon,
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    category: "frontend",
  },
  {
    name: TECH.REACT_NATIVE,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    url: "https://reactnative.dev/",
    category: "frontend",
  },

  // ===== Backend =====
  {
    name: TECH.NODE_JS,
    icon: NodeJsIcon,
    url: "https://nodejs.org/",
    category: "backend",
  },
  {
    name: TECH.PHP,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
    url: "https://www.php.net/",
    category: "backend",
  },
  {
    name: TECH.LARAVEL,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
    url: "https://laravel.com/",
    category: "backend",
  },
  {
    name: TECH.CSHARP,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
    icon: TbBrandCSharp,
    url: "https://learn.microsoft.com/en-us/dotnet/csharp/",
    category: "backend",
  },
  {
    name: TECH.DOTNET,
    icon: DotNetNewIcon,
    url: "https://dotnet.microsoft.com/",
    category: "backend",
  },

  // ===== Database =====
  {
    name: TECH.MYSQL,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
    url: "https://www.mysql.com/",
    category: "database",
  },
  {
    name: TECH.POSTGRESQL,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
    url: "https://www.postgresql.org/",
    category: "database",
  },
  {
    name: TECH.MONGODB,
    icon: MongoDbIcon,
    url: "https://www.mongodb.com/",
    category: "database",
  },
  {
    name: TECH.FIREBASE,
    icon: FirebaseIcon,
    url: "https://firebase.google.com/",
    category: "database",
  },

  // ===== Version Control =====
  {
    name: TECH.GIT,
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    url: "https://git-scm.com/",
    category: "tools",
  },
];
