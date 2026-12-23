# ENSH Physique 03 Design System

This project-specific system is authoritative. It intentionally overrides generic style and palette recommendations.

## Product and visual direction

- **Product:** bilingual physics-learning app for ENSH Physique 03.
- **Style:** premium scientific editorial with a cinematic atom scene, restrained glass surfaces, precise geometry, and calm physics motifs.
- **Brand:** icy sky blue and cyan for the atom and interactions; warm coral is a small orbit accent; gold remains for stars and resonance; emerald for success; crimson for incorrect answers; violet for boss/challenge states.
- **Density:** spacious desktop layouts, compact but touch-friendly mobile layouts.
- **Motion:** slowly precessing 3D atom with spring-damped cursor parallax; quiz automatically uses Calm mode. Respect reduced motion.

## Color tokens

`tokens.json` is the source of truth; `tokens.css` is generated from it and imported by `src/styles.css`.

| Role | Dark | Light | CSS variable |
|---|---|---|---|
| Primary | `#0EA5E9` | `#036B9B` | `--color-primary` |
| Secondary / glow | `#38BDF8` | `#075985` | `--color-secondary` |
| Accent / star | `#F59E0B` | `#9A5B00` | `--color-accent` |
| Background | `#030813` | `#F2F7FC` | `--color-background` |
| Card | `#0B1422` | `#FFFFFF` | `--color-card` |
| Elevated surface | `#152235` | `#E5EEF7` | `--color-muted` |
| Foreground | `#EAF3FA` | `#122033` | `--color-foreground` |
| Muted foreground | `#B7C7D8` | `#40536A` | `--color-muted-foreground` |
| Success | `#10B981` | `#047857` | `--color-success` |
| Error | `#F43F5E` | `#BE123C` | `--color-destructive` |
| Boss / challenge | `#8B5CF6` | `#6D28D9` | `--color-boss` |
| Atom orbit | `#BFE9FF` | `#60778E` | `--color-atom-orbit` |
| Atom glow | `#79D8FF` | `#1683BD` | `--color-atom-glow` |
| Warm orbit accent | `#F1A18E` | `#C57666` | `--color-atom-warm` |

Use semantic variables rather than raw hex colors in component styles.

## Typography and direction

- Latin headings/display: **Bricolage Grotesque** (tracking `-0.02em`, weights 500/600/700). Latin body/UI: **DM Sans** (weights 400/500/600). Arabic: **IBM Plex Sans Arabic** (weights 400/500/600/700) applied automatically under `html[lang="ar"]` / `html[dir="rtl"]`. Math, XP, ranks, chapter numbers, and formulas: **JetBrains Mono** with `font-variant-numeric: tabular-nums`. Local fallbacks remain available when fonts cannot load.
- Body text is at least 16px where space allows; metadata stays legible at 10px or above.
- Preserve `dir="rtl"` and use logical CSS properties for directional layouts.

## Interaction and accessibility

- Provide visible `:focus-visible` indicators and keyboard-operable controls.
- Interactive targets are at least 44px where practical; bottom navigation remains touch-friendly.
- Use SVG icons with consistent stroke weight; hide decorative marks from assistive technology.
- Maintain readable contrast in both themes and do not rely on color alone for quiz feedback.
- Use `prefers-reduced-motion` to stop nonessential motion and keep the canvas non-interactive.

## Atom background

- Lazy-load `AtomBackground`; it is decorative (`aria-hidden`) and never intercepts input.
- Full mode uses three perspective-projected orbital planes, moving electrons, a restrained nucleus bloom, bokeh, and spring-damped cursor parallax.
- Calm slows and dims the scene, limits parallax, and disables click shockwaves; Off hides the scene. Quiz temporarily derives Calm without changing the saved preference.
- Pause while hidden or outside the viewport; cap DPR, adapt High/Medium/Low quality to viewport and frame time, and clean up observers/listeners on unmount.
- The standalone SVG fallback is an authored illustration based on the written visual specification. Replace it with an optimized reference-derived image when that source is supplied.
- See `DESIGN_NOTES.md` for projection math, spring constants, tuning, and validation details.
