# Challenge Road coverage

This content pass preserves the current `Chapter` / `Lesson` / `Question` schema. The existing `Lesson` entries are the closest supported equivalent to road levels; questions remain associated with a chapter only.

## Chapter totals

| Platform chapter | Lesson pages | Chapter-pool questions | Coverage |
|---|---:|---:|---|
| 1 — Oscillations libres non amorties | 7 | 7 | Course scan, tutorial photos, and supplemental reference |
| 2 — Oscillations libres amorties | 7 | 7 | Course scan, make-up exam, and supplemental reference |
| 3 — Oscillations forcées et résonance | 7 | 7 | Course scan, tutorial photos, and make-up exam |
| 4 — Systèmes couplés à deux DDL | 6 | 7 | Course scan and supplemental reference |
| 5 — Ondes mécaniques | 6 | 7 | Two exams and their answer keys |

All original chapter and question IDs were retained. New lesson and question IDs are stable and unique. All five chapters and all questions remain flagged `needsReview: true`.

## Lesson/source mapping

### Chapter 1 — Free undamped oscillations

| Lesson ID | Source material |
|---|---|
| `lagrange` | `Cour chapitre 2.pdf`; supplemental `RCVER_AI.pdf` |
| `harmonique` | `Cour chapitre 2.pdf`; `photo_2026-11-30_11-41-16.jpg` (TW 02) |
| `ressort-masse` | `Cour chapitre 2.pdf`; TW 02 |
| `energie-conservation` | `Cour chapitre 2.pdf`; TW 02 |
| `pendule-simple` | `Cour chapitre 2.pdf` |
| `circuit-lc` | `Cour chapitre 2.pdf` |
| `ressorts-equivalents` | Supplemental `RCVER_AI.pdf` |

Question pool: `q-ch1-1`–`q-ch1-7`. The set covers the harmonic equation, spring-mass frequency and period, small-angle pendulum, LC oscillator, energy conservation, and series spring equivalence.

### Chapter 2 — Free damped oscillations

| Lesson ID | Source material |
|---|---|
| `amorti` | `Chapitre 3 physique.pdf`; supplemental `RCVER_AI.pdf` |
| `regimes` | `Chapitre 3 physique.pdf`; `exam2023.pdf` |
| `amortissement-visqueux` | `Chapitre 3 physique.pdf`; supplemental `RCVER_AI.pdf` |
| `pulsation-amortie` | `Chapitre 3 physique.pdf`; supplemental `RCVER_AI.pdf` |
| `decrement-logarithmique` | `Chapitre 3 physique.pdf`; supplemental `RCVER_AI.pdf` |
| `facteur-qualite` | `Chapitre 3 physique.pdf`; supplemental `RCVER_AI.pdf` |
| `fonction-dissipation` | `Chapitre 3 physique.pdf`; supplemental `RCVER_AI.pdf` |

Question pool: `q-ch2-1`–`q-ch2-7`. The set covers viscous force, damping coefficient, the three damping regimes, damped pulsation, logarithmic decrement, and Rayleigh dissipation.

### Chapter 3 — Forced oscillations and resonance

| Lesson ID | Source material |
|---|---|
| `forcee` | `Cour chapitre 4.pdf`; `exam2023.pdf`; TW 04 |
| `impedance` | `Cour chapitre 4.pdf`; `Final Exam answer key of physics 4 (1).pdf` |
| `regime-permanent` | `Cour chapitre 4.pdf`; TW 04 |
| `phase-forcee` | `Cour chapitre 4.pdf` |
| `pulsation-resonance` | `Cour chapitre 4.pdf`; TW 04; `photo_2026-11-30_11-41-13.jpg` |
| `bande-passante` | `Cour chapitre 4.pdf`; TW 04 |
| `excitation-support` | `Cour chapitre 4.pdf` |

Question pool: `q-ch3-1`–`q-ch3-7`. The set covers forced motion, steady-state amplitude, phase, resonance, quality factor, impedance, and support excitation.

### Chapter 4 — Coupled systems

| Lesson ID | Source material |
|---|---|
| `modes` | `Cour chapitre 5 (1).pdf`; supplemental `RCVER_AI.pdf` |
| `battement` | `Cour chapitre 5 (1).pdf`; supplemental `RCVER_AI.pdf` |
| `coordonnees-couplees` | `Cour chapitre 5 (1).pdf` |
| `modes-propres` | `Cour chapitre 5 (1).pdf`; supplemental `RCVER_AI.pdf` |
| `couplage-elastique` | `Cour chapitre 5 (1).pdf`; supplemental `RCVER_AI.pdf` |
| `echange-energie` | `Cour chapitre 5 (1).pdf`; supplemental `RCVER_AI.pdf` |

Question pool: `q-ch4-1`–`q-ch4-7`. The set covers degrees of freedom, the characteristic determinant, symmetric in-phase and out-of-phase modes, beating, and elastic coupling.

### Chapter 5 — Mechanical waves

| Lesson ID | Source material |
|---|---|
| `corde` | `Examen-Physique 4.pdf`; `Examen 2026-15-05-2026.pdf` |
| `reflexion` | Both exams and their answer keys |
| `ondes-stationnaires` | `Examen-Physique 4.pdf`; 2025 and 2026 answer keys |
| `corde-impedance` | 2026 exam and answer key |
| `extrema-reflexion` | Both exams and answer keys |
| `ondes-acoustiques` | 2025 and 2026 exams and answer keys |

Question pool: `q-ch5-1`–`q-ch5-7`. The set covers traveling waves, string speed and characteristic impedance, reflection, standing-wave ratio, and acoustic pressure reflection. Electromagnetic-wave exercises in the same exam files were excluded as outside the five platform chapters.

## Gaps and schema limits

- All seed question prompts, choices, explanations and lesson summaries now carry English (`en`) fields; `reviewedEN` remains false pending professor validation (`TRANSLATION_REVIEW.md`).
- The supplied folder has no dedicated ENSH course or tutorial for mechanical-waves Chapter 5. Its coverage is derived from exam questions and answer keys.
- Tutorial photos are marked page 1/2; the second pages are absent. One additional forced-oscillation photo is cropped and its series cannot be identified.
- Road/level fields (`targetTimeSec`, `kind`, `requiredStars`, `sourceResourceId`) are present on `Level` and derived per chapter via `utils/levels.ts`; boss nodes render on the Road with `x/y ?` gates; per-level star results are stored in `levelResults`. No Firestore migration was needed for pre-existing progress because the module registry and level IDs are new additive schema.
- The quiz now supports `choice` (35), `true_false` (10), `equation_builder` (3) and `multi_step` (4) types; `multi_step` is expanded step-by-step in Focus Mode with level scoring integrated.

## Module and feature coverage

| Feature | Physique 03 | Physique 04 |
|---|---|---|
| Module registry | Active | Coming soon / preview |
| Chapter lessons | 33 existing lesson pages across 5 chapters | Empty structure |
| Illustrated chapter study | 3-section study shell + diagram library per chapter | Not authored |
| Formula sheet | Lesson formulas rendered via `<MathText>`; copyable | Empty |
| TD / EMD tabs | Linked through resource metadata + Practice deep-links | Empty |
| Equation Builder | 3 seed items (Ec/Ep/pendulum) + admin editor with live preview | Empty |
| Road levels / stars | Derived per chapter: concept + practice + boss; 60/80/100%-in-time stars; boss gated at 65% of chapter stars | Empty structure |
| Mistake Vault | Owner-only Firestore implementation + guest queue | Multi-module ready |

No Physique 04 curriculum or invented questions were added.

## Update � handoff session 2026-12-12

- Levels now derived per chapter (`utils/levels.ts`): concept + practice + boss (equation-builder/multi-step), boss gated at 65% of chapter stars. Road renders level nodes with earned stars; Quiz runs `?level=` sessions with the level target timer and `starsForScore` (60/80/100%-within-time).
- Question types: `choice` 35, `true_false` 10 (2/chapter), `equation_builder` 3 (Ch.1), `multi_step` 4 (Ch.2 exam2023 rod, Ch.3 forced, Ch.4 coupled, Ch.5 ENSH-2026 string). All `needsReview: true`; all carry English fields.
- Diagrams: 8 reusable SVGs (`components/diagrams.tsx`) mapped per lesson/chapter in study pages and quiz; tap-to-zoom overlay.
- Resources: 14 entries serving real files from `public/content/` (courses remapped by content, TW photos, exams + corrig�s).
- Admin: split-screen editor with create/duplicate/delete/reorder, type selector, symbol toolbar, live phone-frame preview; lesson editor for FR/AR/EN title+summary.
- Gaps remaining: Ch.5 has no dedicated ENSH course handout (exams are the source); TW photo pages are 1/2 only; lesson-section concept/intuition editor not yet built; Playwright audit and emulator rules tests blocked offline.
