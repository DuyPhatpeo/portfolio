import type { Project } from "../types/data";
import { TECH } from "./technologies";

export const projects: Project[] = [
  // Featured Projects
  {
    id: 1,
    image: "/assets/projects/portfolio.webp",
    previewImage: "/assets/projects/portfolio-full.webp",
    detailImage: "/assets/projects/portfolio-detail.webp",
    tags: [TECH.NEXT_JS, TECH.TS, TECH.TAILWIND, TECH.FRAMER_MOTION],
    github: "https://github.com/DuyPhatpeo/portfolio",
    demo: "https://tranduyphat.vercel.app/",
    featured: true,
    reverse: false,
  },
  {
    id: 10,
    image: "/assets/projects/linksnap.webp",
    previewImage: "/assets/projects/linksnap-full.webp",
    tags: [TECH.LARAVEL, TECH.PHP, TECH.HTML, TECH.CSS, TECH.JS, TECH.TAILWIND, TECH.MYSQL],
    github: "https://github.com/DuyPhatpeo/link-snap",
    demo: "http://linksnap.site.je/",
    featured: true,
    reverse: true,
  },
  {
    id: 4,
    image: "/assets/projects/weather-app.webp",
    previewImage: "/assets/projects/weather-app-full.webp",
    tags: [TECH.REACT, TECH.TS, TECH.TAILWIND, TECH.ZUSTAND],
    github: "https://github.com/DuyPhatpeo/weather-app",
    demo: "https://thoitiet24h.vercel.app/",
    featured: true,
    reverse: false,
  },

  // Web Applications
  {
    id: 3,
    image: "/assets/projects/restaurant.webp",
    previewImage: "/assets/projects/restaurant-full.webp",
    tags: [TECH.REACT, TECH.FIREBASE],
    github: "https://github.com/DuyPhatpeo/restaurant",
    demo: "https://restaurant-phat.vercel.app/",
    featured: false,
  },
  {
    id: 5,
    image: "/assets/projects/dinocine.webp",
    previewImage: "/assets/projects/dinocine-full.webp",
    tags: [TECH.REACT, TECH.TAILWIND],
    github: "https://github.com/DuyPhatpeo/movie-web-app",
    demo: "https://dinocine.vercel.app",
    featured: false,
  },
  {
    id: 6,
    image: "/assets/projects/dinostore.webp",
    previewImage: "/assets/projects/dinostore-full.webp",
    tags: [TECH.REACT, TECH.TAILWIND],
    github: "https://github.com/DuyPhatpeo/dinostore",
    demo: "https://dinostorevn.vercel.app/",
    featured: false,
  },

  // Mobile Applications
  {
    id: 9,
    image: "/assets/projects/pokedex.webp",
    tags: [TECH.REACT_NATIVE, TECH.EXPO, TECH.TS, TECH.NATIVEWIND, TECH.ZUSTAND],
    github: "https://github.com/DuyPhatpeo/pokedex",
    demo: null,
    featured: false,
  },

  // Bots & Tools
  {
    id: 7,
    image: "/assets/projects/dinobot.webp",
    previewImage: "/assets/projects/dinobot-full.webp",
    tags: [TECH.NODE_JS, TECH.DISCORD_JS],
    github: "https://github.com/DuyPhatpeo/DinoBotDiscord",
    demo: "https://dinobotvn.vercel.app/",
    featured: false,
  },
];
