import { skills } from "@constants/skillsData";
import {
  TECH_ICONS,
  TECH_BRAND_COLORS,
  resolveTechName,
} from "@constants/technologies";

interface TechIconProps {
  name: string;
  className?: string;
  monochrome?: boolean;
  /** Reveal brand color on parent `.group/tech` hover when `monochrome` is enabled */
  colorOnHover?: boolean;
}

export default function TechIcon({
  name,
  className = "w-4 h-4",
  monochrome = false,
  colorOnHover = false,
}: TechIconProps) {
  const cleanName = (name || "").trim();
  const canonicalName = resolveTechName(cleanName);

  const skill = skills.find(
    (s) =>
      s.name.toLowerCase() === canonicalName.toLowerCase() ||
      s.name.toLowerCase() === cleanName.toLowerCase()
  );
  const rawBrandColor = TECH_BRAND_COLORS[canonicalName];
  const brandColor = monochrome ? undefined : rawBrandColor;

  const monoClass = monochrome
    ? colorOnHover
      ? "grayscale opacity-75 group-hover/tech:grayscale-0 group-hover/tech:opacity-100 transition-all duration-200"
      : "grayscale opacity-75"
    : "";

  if (skill?.logo) {
    return (
      <img
        src={skill.logo}
        alt={name}
        loading="lazy"
        className={`${className} ${monoClass} object-contain shrink-0 ${
          skill.invertDark ? "dark:invert" : ""
        }`}
      />
    );
  }

  if (skill?.icon) {
    const IconComp = skill.icon;
    return (
      <span
        className={`${className} ${monoClass} inline-flex items-center justify-center shrink-0`}
      >
        <IconComp
          className="w-full h-full object-contain"
          style={brandColor ? { color: brandColor } : undefined}
        />
      </span>
    );
  }

  const FallbackIcon =
    TECH_ICONS[canonicalName] || TECH_ICONS[cleanName];
  if (FallbackIcon) {
    const hoverStyle =
      monochrome && colorOnHover && rawBrandColor
        ? ({ "--tech-hover-color": rawBrandColor } as React.CSSProperties)
        : brandColor
          ? { color: brandColor }
          : undefined;

    return (
      <FallbackIcon
        className={`${className} ${monoClass} ${
          monochrome && colorOnHover && rawBrandColor
            ? "group-hover/tech:text-[var(--tech-hover-color)]"
            : ""
        } shrink-0`}
        style={hoverStyle}
      />
    );
  }

  return null;
}
