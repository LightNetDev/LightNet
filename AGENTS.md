# AGENTS

## Conventions

- Change README files only when the user explicitly asks.
- Name the prop that passes in outside CSS classes `className`, in both Astro and React components.
- Keep UI simple and clean; take visual cues from Airbnb (spacious, calm, neutral).
- Layouts must work in both LTR and RTL (use logical properties and avoid left/right-only rules).
- Only use web platform features classified as Baseline Widely available.
- Prefer self-documenting code. Comments should explain intent and non-obvious decisions rather than restating the implementation.
- Add a changeset (`pnpm changeset`) for changes to published packages.

## Localization workflow

- Add new keys in `packages/lightnet/src/i18n/translations/en.yml` and to the `LightNetTranslationKey` union in `packages/lightnet/src/i18n/translations.ts`.
- Use `Astro.locals.i18n.t` in UI and avoid hard-coded strings.
- In Astro components, read text direction and other locale info from `Astro.locals.i18n`.

## Verification

- `pnpm dev` runs the playground site in `playground/` for manual testing.
- Always run `pnpm fmt` for every task that changes code or styles.
- Always run `pnpm typecheck` for every task that changes code or types.
- Always run unit tests with `pnpm test`.
- Run end-to-end tests (`pnpm e2e`, `pnpm e2e:admin`) only when the user asks.
