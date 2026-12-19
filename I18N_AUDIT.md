# i18n audit

## Scope

The application was audited for Arabic (AR), French (FR), and English (EN) UI/data behavior.

## Checks completed

- The language type now includes `fr`, `ar`, and `en`.
- Existing bilingual maps migrate to language maps containing an English fallback.
- The header and Profile expose a three-option AR/FR/EN control.
- `html.lang` and `html.dir` follow the active language.
- Arabic uses Cairo and RTL document direction; FR/EN use the Latin Inter/Segoe UI stack.
- Existing quiz, course, lesson, road and chapter values use the shared fallback resolver.
- Western 0–9 digits remain in timers, scores and ranks.
- KaTeX nodes remain isolated LTR.

## Known findings

- Existing English content is initially populated from French because the seed has no professor-approved EN edition. `reviewedEN` is false for the migrated content.
- Several decorative eyebrow labels remain FR-only in the current design. They are being treated as design labels for this pass, not translated data.
- Full screenshot and pseudo-localization automation remains to be completed with Playwright.
- Long English and French strings require final 375/768/1024/1440 viewport checking.
- Module registry titles, the gateway, module switcher, module-status labels and the Mistake Vault were added with AR/FR/EN maps.
- Physique 04 intentionally has a preview-only empty state and is not curriculum-translated.

## Added tooling

- `scripts/check-i18n.ts` checks for all three UI language blocks and variable-placeholder parity.
- `src/utils/i18n.test.ts` verifies fallback and legacy-map migration.
