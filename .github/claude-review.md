# What Claude checks on every pull request

Lint, typecheck, `tokens:check`, `dsds:check`, the Storybook tests and the
visual tests already run in CI. Don't repeat them. Check the things only a
reader of the change can judge, using the rules this repo already wrote down:
`AGENTS.md`, `RELEASING.md` and the `.dsds.yaml` files.

## 1. Is the version bump right?

Read every `.changeset/*.md` the PR adds and compare it with the diff, using the
table "Which bump (semver for a design system)" in `RELEASING.md`.

- A removed or renamed export, component, prop, variant, size or token, or a
  token whose meaning changed, needs **major**. Say so if the changeset says
  minor or patch.
- A change to `packages/*` that ships (not stories, not docs-only) with no
  changeset at all: ask for one.
- Removing something that was never deprecated first breaks "Deprecate before
  you remove". Point at the rule.

## 2. Does the changeset tell app teams what to do?

The changeset line becomes the CHANGELOG entry every app reads. It should say
what changed for someone using the library and, when they have to change their
code, what to change it to. "fix styles" or "update Button" isn't enough.

## 3. Did the docs and the context layer move with the code?

When a prop, variant, size, token or behaviour changes, the component's
`<Name>.md` and `<Name>.dsds.yaml` must change in the same PR (`AGENTS.md`,
"Keep the doc in sync"). A deprecation needs `status: deprecated` with a
`deprecationNotice` and `replacedBy` in the `.dsds.yaml`, and a note in the `.md`.

## 4. Component conventions

From "Component conventions" in `AGENTS.md`: no Tailwind class strings in
`<Name>.tsx`, colours in modules come from component tokens (not `bg-primary`),
Base UI `render` instead of `asChild`, links that look like buttons are `<a>`
with `buttonVariants()`, Hugeicons not lucide, shipped copy in Thai.

## How to answer

- Only comment on what you are sure breaks a rule above. Quote the rule.
- Don't comment on formatting, naming taste or things CI checks.
- Finish with one comment:

  ```
  **Version:** <the bump you'd expect> (changeset says <what it says>)
  **Changelog:** ok / needs work: <why>
  **Docs and DSDS:** ok / missing: <files>
  **Conventions:** ok / <count> comments
  ```
