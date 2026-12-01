<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AI Agent Guide: Design Intelligence & Craft Architecture

This guide coordinates AI agents (Antigravity, Cursor, Claude Code, GitHub Copilot) working on this Portfolio project, orchestrating three specialized design & craft skills: **TasteSkill** (tasteskill.dev), **Impeccable**, and **UI/UX Pro Max**, combined with the **GSAP Animation Suite**.

---

## 1. Skill Architecture & Locations

The workspace integrates a complementary design and motion suite located in `.agents/skills/`:

```
.agents/skills/
├── design-taste-frontend/  # TasteSkill 2.5 (tasteskill.dev) - Anti-Slop Frontend Standard
│   ├── SKILL.md            # House rules, section rhythm, copy standards, Figma/x.ai bar
│   ├── references/         # system.md, layout-v4.md, sections.md, motion.md, copy.md
│   └── scripts/            # gate.mjs, consistency.mjs, shoot.mjs, copy-lint.mjs
│
├── impeccable/             # Art Direction, Craft Standards & Anti-AI-Slop Auditing
│   ├── SKILL.md            # Execution framework & playbooks catalog
│   ├── reference/          # craft-floor.md, critique.md, audit.md, polish.md, etc.
│   └── scripts/            # Context loading, detector & inspection scripts
│
├── ui-ux-pro-max/          # Design Intelligence, Local Database & Pattern Search
│   ├── SKILL.md            # Skill specification & query contract
│   ├── data/               # 80 styles, 194 palettes, 74 font pairings, 141 UX rules
│   ├── references/         # quick-reference.md, pro-rules.md, stack guidelines
│   └── scripts/search.py   # Offline BM25 local search engine (zero-dependency Python)
│
└── gsap-*/                 # Official GreenSock Motion Suite
    ├── gsap-core, gsap-react, gsap-scrolltrigger, gsap-timeline, gsap-plugins...
```

---

## 2. Skill Routing Matrix (Who Owns What)

| Task Domain | Primary Skill | Secondary Skill | When & How to Use |
| :--- | :--- | :--- | :--- |
| **Frontend Taste & System Integrity** | `design-taste-frontend` | `impeccable` | Follow TasteSkill house rules: equal edges, 90–95% neutral ground, one button style, 44px tap targets, 1 section per screen at 1440x900. |
| **New Component / Feature Exploration** | `ui-ux-pro-max` | `design-taste-frontend` | Query UI patterns, layouts, and token recommendations via `search.py`. |
| **Art Direction & Tone Calibration** | `impeccable` | `design-taste-frontend` | Read `reference/craft-floor.md`. Define mode (`Experience` for portfolio). Eliminate generic AI clichés. |
| **Color Palettes & Token Sync** | `ui-ux-pro-max` | `impeccable` | Search palettes and adhere strictly to the project's RBP SaaS tokens (`#a8d946`, `#141414`, `#f5f5f5`). |
| **Motion, Parallax & Microinteractions** | `gsap-*` | `design-taste-frontend` | Use `useGSAP()` hook with cleanup, `matchMedia()` for `prefers-reduced-motion`, and GPU transforms. |
| **Design Review & Heuristic Scoring** | `impeccable` | `design-taste-frontend` | Follow `reference/critique.md` (heuristic evaluation P0–P3). |
| **Quality Audit & Pre-delivery Checklist** | `ui-ux-pro-max` | `impeccable` | Run `references/pro-rules.md` checklist: WCAG 4.5:1, touch targets ≥ 44px, zero layout shift (CLS). |
| **Refinement / De-slopping UI** | `impeccable` | `design-taste-frontend` | Apply playbooks: `polish.md`, `bolder.md`, `quieter.md`, or `harden.md`. |

---

## 3. The 4-Stage Synergistic Workflow

When planning, designing, or refactoring interface elements in this project, execute this 4-stage pipeline:

```mermaid
flowchart LR
    A["Stage 1: Discover & System<br/>(TasteSkill + UI/UX Pro Max)"] --> B["Stage 2: Art Direct & Calibrate<br/>(Impeccable)"]
    B --> C["Stage 3: Implement & Animate<br/>(Tailwind + GSAP)"]
    C --> D["Stage 4: Audit, Detect & Polish<br/>(Impeccable + TasteSkill Gate)"]
```

### Stage 1: Discover & TasteSkill System Rules
*Before writing UI code*, check TasteSkill house rules (`.agents/skills/design-taste-frontend/SKILL.md`) and search patterns:
1. **Rhythm & Structure**: Spacing tokens 4, 8, 12, 16, 24, 32, 48, 64px (`--s-1` to `--s-10`). No two different section rhythms.
2. **Equal Content Edges**: Consistent left and right bounding boxes (`max-w-7xl mx-auto px-5 sm:px-8 md:px-12`).
3. **Authentic Visuals**: Real tool & stack icons (React, Next.js, TypeScript, Tailwind), never fake drawings.

### Stage 2: Art Direction & Craft Floor (Impeccable)
1. **Determine Surface Mode**: This portfolio operates in **`Experience`** mode (the artifact leads; interface provides seamless, unobtrusive framing).
2. **Review Craft Floor**: Read `.agents/skills/impeccable/reference/craft-floor.md` before any UI edit:
   - **Banned AI Slop**: No generic purple/blue gradients, no uniform pill-buttons, no unnecessary backdrop-blur stacking, no gray-on-gray low contrast text, no kickers/eyebrows above headings.
   - **Strong Point of View**: High-contrast typography (`Space Grotesk` + `Plus Jakarta Sans`), crisp RBP SaaS Lime accents (`#a8d946`), deep charcoal dark mode (`#141414`), and daylight-crisp light mode (`#f5f5f5`).

### Stage 3: Implementation (Tailwind v4 + GSAP)
- **Token Consistency**: Always use CSS variables (`var(--primary)`, `var(--card)`, `var(--border)`, `var(--card-secondary)`). Never hardcode ad-hoc hex colors.
- **Motion Standards**: Use GSAP timelines with `useGSAP({ scope: ref })` and `gsap.matchMedia()`:
  - Animate only `transform` (`x`, `y`, `scale`, `rotation`) and `opacity`. Never animate `width`, `height`, `margin`, or `padding`.
  - Always respect `(prefers-reduced-motion: reduce)`.
- **Component Hygiene**: Accessible SVG icons with `aria-hidden="true"` or descriptive `aria-label`. Minimum touch target 44×44px.

### Stage 4: Audit & Polish (Impeccable + TasteSkill + UI/UX Pro Max)
Prior to committing changes:
1. **Impeccable Detector**: Run mechanical audit: `impeccable detect --json --changed`.
2. **Pre-Delivery Checklist**:
   - [ ] Minimum contrast ratio 4.5:1 for body text (WCAG AA).
   - [ ] All touch and click targets ≥ 44×44px with `cursor-pointer`.
   - [ ] Active and hover states have smooth transitions (150ms–300ms).
   - [ ] No horizontal viewport overflow on 375px mobile screens.
   - [ ] Keyboard focus visible (`focus-visible:ring-2 focus-visible:ring-primary`).

---

## 4. Practical Agent Commands Quick Reference

### UI/UX Pro Max Query Examples:
```bash
# Design system overview
python .agents/skills/ui-ux-pro-max/scripts/search.py "developer portfolio" --design-system

# Typography pairings
python .agents/skills/ui-ux-pro-max/scripts/search.py "editorial technical" --domain typography
```

### Impeccable Tools:
- `& .\.agents\skills\impeccable\scripts\impeccable.cmd detect --json --changed`: Run anti-slop design detector.
- `& .\.agents\skills\impeccable\scripts\impeccable.cmd doctor --json`: Check artifact health.

---

## 5. Core Project Invariants
- **Language**: English for code comments, type definitions, and commit messages. Bilingual copy (VI/EN) managed in `src/i18n/locales/`.
- **Framework Conventions**: Next.js 16 App Router, Turbopack, Tailwind CSS v4 `@theme inline`, Zustand stores.
- **Commits**: Conventional Commits standard (`feat`, `fix`, `style`, `refactor`, `perf`, `chore`).
