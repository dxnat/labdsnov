---
"@designil/labdsnov": major
"@designil/labdsnov-tokens": minor
---

**Breaking:** Button's `link` variant is removed, from `<Button variant="link">` and from `buttonVariants({ variant: "link" })` (deprecated since 1.2.0). Use `TextLink` or `textLinkVariants()` for a link and `variant="ghost"` for a quiet button. A codemod does it for you: `npx jscodeshift --parser=tsx -t https://raw.githubusercontent.com/dxnat/labdsnov/main/codemods/2.0.0-text-link.ts src`. See `docs/Migrating.md`.

`@designil/labdsnov-tokens`: `--button-link-fg` is deprecated (no component uses it any more); use `--text-link-fg`. It's removed in the tokens' next major.
