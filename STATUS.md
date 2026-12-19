# STATUS — ENSH 2CPST Physics platform (handoff takeover, 2026-12-12 session)

Build health at takeover: `npm run build`, `lint`, `test`, `check:i18n` all green. Git was **not** a repo
(`Is directory a git repo: no`); no commits exist. Previous agent's claimed fixes (auth XP wipe, timer,
lesson route params, mistake loading) were verified in code and are indeed applied.

## Audit vs brief §§4–14 (verified in code this session)

| § | Item | State | Evidence |
|---|---|---|---|
| 4.1 | Loading page, weighted real steps, 900 ms min, 8 s retry | DONE | `LoadingSplash.tsx`, `utils/loadingProgress.ts` |
| 4.2 | Module chooser, Physique 04 disabled + toast | DONE | `ModuleGateway.tsx`; gateway XP/stars now wired from store (`levelResults`, `points`) |
| 5 | Module registry, module-scoped routes, migration | DONE | `modules/modules.ts`, `scripts/migrate-modules.ts`; scene id renamed `wavesVibration` → **`vibrationLab`** |
| 6 | Scene system atom/vibrationLab/calm, Full/Calm/Off, focus auto-calm | DONE (this session) | Atom now renders **only** on `/` loading + `/gateway` (lazy chunk, released in module); focus calm fixed for `/m/:id/quiz` routes (`backgroundMode.ts` regex, was exact `/quiz` only); sidebar hidden in focus mode |
| 6.3 | vibrationLab analyzer | DONE (this session) | `LiveBackground.tsx`: coral sweep trace on graticule, ghost waveform, D marker, T bracket (one cycle), phasor + guide line, mass-spring (desktop), legend f/T/ω/D + "slow motion ÷40", cursor freq ±15%/amp modulation easing back, tap ring-down, chapter ambience ch2 decay+envelope, ch3 resonance swell, ch4 beats, ch5 propagating copies, boss violet; adaptive tiers; reduced-motion static frame |
| 7 | Accounts, ENSH email/matricule, verification, rules, admin claim | DONE (prior) + profile password fix (this session) | `AuthPages.tsx`, `useAuthStore.ts`, `firestore.rules`, `scripts/set-admin.ts`; Profile now has separate current/new password fields (was same-field bug) + Vault/Admin quick links (mobile access) |
| 8 | XP anti-farming, leaderboard top-50/45 s cache | DONE (prior) | `config/xp.ts`, `Leaderboard` in `App.tsx` |
| 9 | AR/FR/EN, MathText | DONE (this session) | UI chrome trilingual; **all** seed chapter/lesson titles/subtitles, question prompts, choices, explanations and lesson summaries now carry `en` fields (43 lesson strings + 56 question strings). `localizedText` fallback chain EN → FR → AR intact. MathText + normalize script DONE (prior). `reviewedEN` stays false pending professor validation. |
| 9 | Choice order | DONE (this session) | Deterministic per-question shuffle (`displayOrder`) — previously correct answer was always first |
| 10 | Courses hub, chapter study tabs, resources | DONE (this session) | PDFs/TW photos copied to `public/content/` (were missing → broken links); `resources.json` remapped by content (filenames offset by one chapter); All/Cours/TD-TW/EMD filters; per-resource "Practice this Lesson" deep-links; sticky practice button → first unfinished level; SVG diagram library (`components/diagrams.tsx`, 8 diagrams, zoom) used in study + quiz |
| 11 | Road, stars, boss gating, Focus Mode, formula drawer | DONE (this session) | `utils/levels.ts` (`starsForScore` 60/80/100%-in-time, boss = 65% chapter stars); per-chapter level nodes on Road with stars/lock; Quiz accepts `?level=` / `?chapter=`, level target timer, timer pauses when tab hidden, exit-with-confirm, f(x) formula drawer, diagrams on questions |
| 11 | Question types | DONE (this session) | `true_false` (10 items) and `multi_step` (4 EMD-style bosses from exam2023/RCVER/ENSH-2026) added to domain + seed + Quiz step expansion |
| 11 | Equation Builder | DONE (prior) | `EquationBuilder.tsx`, `equationBuilder.ts` |
| 12 | Mistake Vault, Challenge a Friend | DONE | `MistakeVault.tsx`, `challengeCard.ts` |
| 13 | Admin | PARTIAL → improved (this session) | Split-screen editor: question picker, FR/AR/EN fields with missing-translation badges, physics symbol toolbar at cursor, live phone-frame preview (MathText + diagram), save via `replaceData`; **create, duplicate, delete, reorder** questions added; type selector (choice/true_false/equation_builder/multi_step) with correct-answer picker; **lesson editor** (chapter/lesson pickers, FR/AR/EN title+summary). Still missing: lesson-section concept/intuition editor, SVG diagram picker, JSON import file label wiring verified. |
| 14 | Tests | DONE | 54 unit tests pass (incl. `seed.en.test.ts` EN coverage, `levels.test.ts`, atom-path tests). **Blocked offline:** Playwright visual/overflow/audit and emulator-based Firestore rules/E2E tests (npm registry unreachable, no firebase CLI installed). Rules tests exist (`tests/firestore.rules.test.ts`, skipped without emulator). |

## Content grounding (this session)
- Scanned course PDFs have no text layer; pages rendered and read with Windows OCR. Filename↔content offset confirmed: `Cour chapitre 2` = platform Ch.1, `Chapitre 3` = Ch.2, `Cour chapitre 4` = Ch.3, `Cour chapitre 5` = Ch.4. `resources.json` remapped accordingly.
- `exam2023.pdf` = Physique 03 rattrapage 17/03/2024 (rod+masses EMD → boss-ch2). TW photos = TW N°01/N°02 (Ch.1) + forced-oscillation exercises (Ch.3), copied to `public/content/tw/`.
- `images.jfif` reference: **not found** anywhere under Desktop/ENSH or the project. Scene built from the brief's numeric spec instead. Please supply the file if you want pixel-level tuning. Never shipped.

## Checks
`lint` 0 errors (1 fast-refresh warning in diagrams.tsx) · `tsc` clean · `vitest` 54 passed / 5 skipped · `check:i18n` pass · `vite build` OK (AtomBackground separate 16.7 kB chunk). **Blocked offline:** Playwright visual/overflow audit + emulator E2E/Firestore rules tests (npm registry unreachable, no firebase CLI).

## Remaining (next sessions)
1. Run Playwright visual/overflow audit (375/768/1024/1440 × AR/FR/EN × dark/light) + reduced-motion/contrast pass once network is restored. Fix any clipping/overflow before shipping.
2. Run Firestore rules tests via emulator (`npm run test:rules` if wired) + E2E flow (register → verify → login → level → vault → leaderboard → delete) with fake accounts only.
3. `git init` + first commit (repo is not under git).
4. Your actions: deploy `firestore.rules`, authorized domains, API key restriction, professor admin claim (`scripts/set-admin.ts`) — see `FIREBASE_SETUP.md`.
5. Professor review: all new/EN items are `reviewedEN: false` / `needsReview: true` — see `TRANSLATION_REVIEW.md` and `CONTENT_REVIEW.md`.
