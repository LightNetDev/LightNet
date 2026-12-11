# AGENTS

## Conventions

- Change README files only when the user explicitly asks.
- Name the prop that passes in outside CSS classes `className`, in both Astro and React components.
- Keep UI simple and clean; take visual cues from Airbnb (spacious, calm, neutral).
- Layouts must work in both LTR and RTL (use logical properties and avoid left/right-only rules).
- Only use web platform features classified as Baseline Widely available.
- Add a changeset (`pnpm changeset`) for changes to published packages.

## Comments

- Make code explain itself through names, types, and structure. When code needs a comment to be understood, change the code: name the magic value, extract the function, share the duplicated constant, fix the type.
- Write JSDoc for the public API Site Administrators use: modules under `exports/`, the integration config schemas, and the content schemas. Describe the contract: meaning, default, constraints.
- In `packages/cli`, JSDoc holds the types of the `@ts-check` JavaScript; keep it.
- Elsewhere, comment only an outside fact: behaviour of a browser, service, or library that the code cannot show, ideally with a link. Keep it to one or two lines.
- Put the reasoning behind design decisions in the PR description.

## Localization workflow

- Add new keys in `packages/lightnet/src/i18n/translations/en.yml` and to the `LightNetTranslationKey` union in `packages/lightnet/src/i18n/translations.ts`.
- Use `Astro.locals.i18n.t` in UI and avoid hard-coded strings.
- In Astro components, read text direction and other locale info from `Astro.locals.i18n`.

## Verification

- `pnpm dev` runs the playground site in `playground/` for manual testing.
- Always run `pnpm fmt` for every task that changes code or styles.
- Always run `pnpm typecheck` for every task that changes code or types.
- Always run unit tests with `pnpm test`.
- After changes that add comments, run the `comment-review` skill. Do the refactors it lists that fall within the task; report the rest.
- Run end-to-end tests (`pnpm e2e`, `pnpm e2e:admin`) only when the user asks.
