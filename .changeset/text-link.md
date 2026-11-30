---
"@designil/labdsnov": minor
"@designil/labdsnov-tokens": minor
---

Add `TextLink` (and `textLinkVariants()`): a link in a sentence or on its own line, always underlined, in the size of the text around it. A framework link goes in `render`: `<TextLink render={<Link href="/funds" />}>`. New tokens `--text-link-fg` and `--text-link-hover-fg`.

**Deprecated:** Button's `variant="link"` and `buttonVariants({ variant: "link" })`. They still work, warn once in the console during development, and are removed in 2.0.0. Replace a link styled with `buttonVariants({ variant: "link" })` with `TextLink`, and a `<Button variant="link">` that does something on the page with `variant="ghost"`. See `docs/Migrating.md`.
