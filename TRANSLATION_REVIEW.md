# English translation review

All existing English strings require review by the professor or a qualified translator.

## Status

- Runtime migration creates an English fallback from the existing French map, then Arabic.
- Migrated content is marked `reviewedEN: false`.
- No real student identifiers or credentials are used in translations or tests.

## Items needing review

- Every existing chapter title and subtitle.
- Every existing lesson title and summary.
- Every existing question prompt, choice and explanation.
- Scientific French terms kept beside English labels.
- Physics signs, units and terminology.
- UI copy in `src/App.tsx`, including authentication copy when it is added.

Once reviewed, set `reviewedEN: true` on the corresponding chapter, lesson or question.

## Update — handoff session 2026-12-13

- English **titles and subtitles** for all 5 chapters and all 33 lessons authored in `src/data/seed.ts` (43 strings) — unreviewed.
- English for `true_false` (10) and `multi_step` (4, incl. sub-steps) items added — unreviewed.
- English **prompts, choices, explanations** for all 35 original `choice` questions and **lesson summaries** for all 33 lessons authored this session (`EN_TRANSLATIONS` / `EN_SUMMARIES` in `src/data/seed.ts`, ~56 question strings + 33 summaries) — unreviewed. `reviewedEN` remains false everywhere pending professor validation.
- All new strings live alongside the existing French/Arabic maps; `localizedText` fallback chain EN ? FR ? AR is intact.
