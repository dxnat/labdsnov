---
name: labdsnov
description: Use when installing, using or upgrading @designil/labdsnov, or building screens, prototypes or stories with its components.
---

# Building with @designil/labdsnov

The package ships its own docs and rules, matched to the version the project installed. Read those, not docs from memory or from a different version.

## Before writing UI

1. Open `node_modules/@designil/labdsnov/package.json` and note the version.
2. Read `node_modules/@designil/labdsnov/llms.txt`. It lists every doc and component file in the package.
3. Read `node_modules/@designil/labdsnov/src/index.dsds.yaml`: app setup and the rules every screen shares (accessibility, Thai copy, Buddhist-year dates, composition).
4. For each component you plan to use, read `src/components/<Name>/<Name>.dsds.yaml`. Start with its `when-to-use` section. If a `must-not` or `should-not` item matches your case, use the component in its `alternatives` instead.

## While building

- `must` / `must-not` rules are hard limits. `should` / `should-not` are defaults; if you break one, say why.
- Use only the variants, sizes and parts listed in `traits` and the anatomy definitions. Don't invent props or fake a missing variant with `className`. If the design needs something missing, say so.
- Write UI copy in Thai, with dates in the Buddhist year.
- Items under "Open decisions" or marked `TODO` are not settled. Don't decide them; list the ones your work depends on.

## Upgrading

- Before changing the version, read `docs/Migrating.md` in the installed package, then again after installing the new one. Each section says what changed, why, and what to write instead.
- If a section names a codemod, run it first, then fix by hand what it skips.
- A console warning in development means a deprecated API is still in use. Look it up in `docs/Migrating.md` and replace it before the next major removes it.

## When you hand the work over

List the `must` rules you checked and any rule you couldn't meet.
