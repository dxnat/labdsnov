---
"@designil/labdsnov-tokens": major
"@designil/labdsnov": minor
---

New package `@designil/labdsnov-tokens`: every token (primitive `--palette-*`, semantic and component tokens, light and `.dark`) as plain CSS custom properties, for apps that don't use React or Tailwind (`@import "@designil/labdsnov-tokens/tokens.css"`). `@designil/labdsnov` now depends on it, and `@designil/labdsnov/styles.css` is unchanged: it still contains every token, so apps that use the components don't need to install or change anything.
