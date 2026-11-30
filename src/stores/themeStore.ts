import { create } from "zustand";

interface ThemeState {
  darkMode: boolean;
  initTheme: () => void;
  toggleDarkMode: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  // Always initialize as true to ensure SSR and initial client hydration match
  darkMode: true,

  initTheme: () => {
    if (typeof window === "undefined") return;
    const local = localStorage.getItem("theme");
    const isDark = local === "light" ? false : true;

    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    set({ darkMode: isDark });
  },

  toggleDarkMode: () =>
    set((state) => {
      const newMode = !state.darkMode;

      if (typeof window !== "undefined") {
        document.documentElement.classList.toggle("dark", newMode);
        localStorage.setItem("theme", newMode ? "dark" : "light");
      }

      return { darkMode: newMode };
    }),
}));
