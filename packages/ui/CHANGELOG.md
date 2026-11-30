# @designil/labdsnov

## 1.2.0

### Minor Changes

- 361889b: Add `TextLink` (and `textLinkVariants()`): a link in a sentence or on its own line, always underlined, in the size of the text around it. A framework link goes in `render`: `<TextLink render={<Link href="/funds" />}>`. New tokens `--text-link-fg` and `--text-link-hover-fg`.

  **Deprecated:** Button's `variant="link"` and `buttonVariants({ variant: "link" })`. They still work, warn once in the console during development, and are removed in 2.0.0. Replace a link styled with `buttonVariants({ variant: "link" })` with `TextLink`, and a `<Button variant="link">` that does something on the page with `variant="ghost"`. See `docs/Migrating.md`.

- 46f5cf4: New package `@designil/labdsnov-tokens`: every token (primitive `--palette-*`, semantic and component tokens, light and `.dark`) as plain CSS custom properties, for apps that don't use React or Tailwind (`@import "@designil/labdsnov-tokens/tokens.css"`). `@designil/labdsnov` now depends on it, and `@designil/labdsnov/styles.css` is unchanged: it still contains every token, so apps that use the components don't need to install or change anything.

### Patch Changes

- Updated dependencies [361889b]
- Updated dependencies [46f5cf4]
  - @designil/labdsnov-tokens@1.0.0

## 1.1.0

### Minor Changes

- 4a6ea87: Add a primitive colour layer: `--palette-*` CSS variables (e.g. `--palette-orange-700`, `--palette-olive-950`) that the semantic tokens now point at. Every semantic and component token resolves to the same colour as before.

### Patch Changes

- c5eed08: Ship a DSDS context layer with the package: `src/index.dsds.yaml` and a `<Name>.dsds.yaml` per component, structured usage rules (level, evidence, checks, alternatives, traits) for agents and tools. Fix FundCard.md, which said the image renders through Next.js (it's a plain `<img>`).
- c5eed08: CSS module classes are now scoped as `labdsnov_<name>_<hash>` instead of `dsadv_<name>_<hash>`, and the package description no longer names the old DSADV app. Class names were always hashed, so no app should depend on them; style components through `className` or tokens as before.
