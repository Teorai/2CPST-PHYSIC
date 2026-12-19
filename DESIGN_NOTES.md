# ENSH Physique 03 design and atom-scene notes

## Visual system

- The interface is a bilingual scientific-learning app with a cinematic, near-black atom scene and a separate pale blue-white light theme.
- Icy blue is the primary interaction and orbit color. Coral is reserved for occasional orbit highlights, gold for rewards, and violet for challenge/boss states.
- `design-system/ensh-physique-03/tokens.json` is the source of truth. Regenerate `tokens.css` with:

  ```powershell
  node ".github\prompts\design-system\scripts\generate-tokens.cjs" --config "design-system\ensh-physique-03\tokens.json" --output "design-system\ensh-physique-03\tokens.css"
  ```

- Latin and Arabic typography remain Inter and Cairo. Layout direction continues to come from document `dir` and logical CSS properties.
- Cards use cool, translucent token-driven surfaces, luminous borders, and restrained backdrop blur. The decorative background remains behind all interactive content.

## 3D projection and interaction

`AtomBackground` is lazy-loaded and draws a transparent, full-viewport Canvas 2D scene. Each circular orbit is sampled in its own plane, inclined around X, turned around Z by its azimuth, then precessed and spring-tilted in 3D. A perspective camera projects the resulting coordinates:

```text
x' = x * D / (D - z)
y' = y * D / (D - z)
```

`D = 1650` CSS pixels. Orbit inclinations are `0.96`, `0.62`, and `1.18` radians; azimuths are `0`, `π/3`, and `2π/3`. The projected radius factors are `1.0`, `0.925`, and `0.85`. Each high-quality orbit has four parallel strokes offset by `-1.5%`, `-0.5%`, `+0.5%`, and `+1.5%`. Depth-weighted alpha dims the far half. Selected short segments use the warm accent.

The atom precesses at `0.028 rad/s` in Full mode and `0.012 rad/s` in Calm mode. Idle sway is below `0.012 rad`. Electron angular speeds are `0.34`, `-0.27`, and `0.22 rad/s`, modulated by a small cosine term to suggest faster motion near the orbital focus; pointer proximity increases speed by at most 34%.

Cursor parallax uses a critically damped spring:

```text
a = k(target - position) - c * velocity
k = 24 s^-2
c = 2 * sqrt(k) = 9.80 s^-1
```

Full mode clamps target tilt to `±0.27 rad` (about 15.5°); Calm mode clamps it to `±0.045 rad` (about 2.6°). The scene uses a fixed `1/60 s` simulation step, caps catch-up at three steps, and does not create per-frame React state or scene arrays. A click/tap on non-interactive background starts one damped shockwave and slight orbital flex; taps on controls are ignored. Pointer listeners are passive, so touch scrolling is not blocked.

The nucleus texture is drawn once per theme from layered radial gradients and a faint horizontal flare. Electron glows are rendered to a downsampled canvas and softly blurred before additive composition in dark mode. Bokeh textures, the grain pattern, and scene buffers are reused; theme and quality changes rebuild only the corresponding static textures.

## Chapter ambience

- Chapter 1 keeps the base orbit brightness.
- Chapter 2 slowly fades and re-excites orbit/trail brightness.
- Chapter 3 sweeps the pulse frequency and gives the nucleus a restrained resonance peak.
- Chapter 4 periodically exchanges orbit brightness.
- Chapter 5 adds faint concentric rings from the nucleus.
- IDs containing `boss` receive violet in place of selected warm orbit segments; the Challenge Road node uses a violet/gold hexagonal style when such a level exists.

Chapter weights ease toward the new state, rather than restarting the scene on route changes. The scene persists across routes and crossfades its opacity briefly.

## Adaptive quality and accessibility

| Tier | Orbit samples | Parallel strokes | Bokeh | Bloom | Grain |
|---|---:|---:|---:|---|---|
| High | 144 | 4 | 12 | 50% resolution | Yes |
| Medium | 96 | 3 | 9 | 35% resolution | No |
| Low | 64 | 1 | 6 | Off | Off |

The initial tier depends on viewport dimensions and hardware concurrency: compact/small-core devices start Low, tablet-sized or mid-core devices start Medium, and larger devices start High. Two consecutive 60-frame windows above `25 ms` downgrade one tier; six 60-frame windows below `16 ms` can restore one tier. DPR is capped at 2. Devices reporting two or fewer logical cores use the static fallback.

The scene pauses while the document is hidden or the canvas is outside the viewport. Reduced-motion mode renders a single static pose, removes pointer response, and never starts the animation loop. Calm uses slower motion, lower brightness, tiny parallax, and no shockwave. The Off setting hides the background. The quiz derives Calm without modifying the saved preference.

The backdrop is decorative (`aria-hidden`, no pointer capture). Interactive controls remain above it. In RTL mode the scene remains decorative and screen-fixed; app layout and content continue to use logical directions.

## Composition and fallback

- Desktop atom center is at `90vw, 20vh`, cropped near the right edge. On mobile it is centered at the top (`50vw`, up to `24vh`) and fades into the base color. Both layouts move at 20% of scroll speed.
- The `<img>` fallback uses `object-fit: cover`, no `will-change`, and the same mobile fade. `public/assets/atom-fallback.svg` is a small static illustration authored from the written description because the requested `bg-atom-reference.jpg` was not present in the workspace or earlier project path. It is not a conversion of the missing reference. Replace this fallback with the supplied source and compressed responsive WebP/AVIF variants when available.

## Validation

Focused tests cover perspective/depth projection, spring-driven orbital coordinates, responsive tier selection, and Calm derivation. Final browser checks should cover both themes, French/Arabic, 375/768/1024/1440px widths, reduced motion, Calm/Off/quiz behavior, a forced Canvas failure, and CPU throttling.

## Multi-module scene system

The atom remains isolated in `LoadingSplash` and is lazy-loaded only for initial/auth loading. Normal routes use `LiveBackground`, whose `scene` is selected from `src/modules/modules.ts`:

- `calm` on gateway, login, register and other neutral routes.
- `wavesVibration` inside Physique 03.
- `electromagnetismOptics` inside the Physique 04 preview.

The shared scene host uses a fixed 30 Hz step, DPR-capped canvas rendering, hidden-page cleanup, theme-aware palettes and reduced-motion static rendering. The Physique 03 curve layer follows a `y = A sin(kx - ωt + φ)` band; Chapter 2 applies a distance envelope. Physique 04 preview curves are deliberately graphical field-line motifs and must be replaced with validated E/B and Snell-law content before the module is activated.
