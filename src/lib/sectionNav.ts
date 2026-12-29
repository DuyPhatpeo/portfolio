export const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "activity",
  "contact",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

/** Ordered section pills shown in the header menu. */
export const MENU_SECTIONS: SectionId[] = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "activity",
  "contact",
];

/** Sections that can be used as scroll-spy targets (excludes "home"). */
export const SPY_SECTIONS = SECTION_IDS.filter(
  (id): id is Exclude<SectionId, "home"> => id !== "home"
);

export const SECTION_SCROLL_EVENT = "portfolio:section-scroll";

const PENDING_SECTION_KEY = "portfolio:pending-section";

export function isSectionId(value: string): value is SectionId {
  return (SECTION_IDS as readonly string[]).includes(value);
}

/**
 * Smoothly scrolls to a section without touching the URL hash.
 * Returns false when the target element isn't mounted yet.
 */
export function scrollToSection(
  id: SectionId,
  behavior: ScrollBehavior = "smooth"
): boolean {
  if (id === "home") {
    window.scrollTo({ top: 0, behavior });
    window.dispatchEvent(
      new CustomEvent<SectionId>(SECTION_SCROLL_EVENT, { detail: id })
    );
    return true;
  }

  const el = document.getElementById(id);
  if (!el) return false;

  el.scrollIntoView({ behavior, block: "start" });
  window.dispatchEvent(
    new CustomEvent<SectionId>(SECTION_SCROLL_EVENT, { detail: id })
  );
  return true;
}

/** Stores a section to scroll to after navigating back to the home page. */
export function setPendingSection(id: SectionId): void {
  try {
    window.sessionStorage.setItem(PENDING_SECTION_KEY, id);
  } catch {
    // Storage can be unavailable in private mode; navigation still works.
  }
}

export function getPendingSection(): SectionId | null {
  try {
    const value = window.sessionStorage.getItem(PENDING_SECTION_KEY);
    return value && isSectionId(value) ? value : null;
  } catch {
    return null;
  }
}

export function clearPendingSection(): void {
  try {
    window.sessionStorage.removeItem(PENDING_SECTION_KEY);
  } catch {
    // Ignore storage errors.
  }
}
