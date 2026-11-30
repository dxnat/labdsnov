# @designil/labdsnov-tokens

## 1.0.0

### Major Changes

- 46f5cf4: New package `@designil/labdsnov-tokens`: every token (primitive `--palette-*`, semantic and component tokens, light and `.dark`) as plain CSS custom properties, for apps that don't use React or Tailwind (`@import "@designil/labdsnov-tokens/tokens.css"`). `@designil/labdsnov` now depends on it, and `@designil/labdsnov/styles.css` is unchanged: it still contains every token, so apps that use the components don't need to install or change anything.

### Minor Changes

- 361889b: Add `TextLink` (and `textLinkVariants()`): a link in a sentence or on its own line, always underlined, in the size of the text around it. A framework link goes in `render`: `<TextLink render={<Link href="/funds" />}>`. New tokens `--text-link-fg` and `--text-link-hover-fg`.

  **Deprecated:** Button's `variant="link"` and `buttonVariants({ variant: "link" })`. They still work, warn once in the console during development, and are removed in 2.0.0. Replace a link styled with `buttonVariants({ variant: "link" })` with `TextLink`, and a `<Button variant="link">` that does something on the page with `variant="ghost"`. See `docs/Migrating.md`.
