# Codemods

Scripts that rewrite an app's code for a breaking release of `@designil/labdsnov`. Each one is named after the version that needs it, and runs with [jscodeshift](https://github.com/facebook/jscodeshift) straight from GitHub, so apps don't install anything:

```bash
npx jscodeshift --parser=tsx --extensions=tsx,ts,jsx,js \
  -t https://raw.githubusercontent.com/dxnat/labdsnov/main/codemods/<name>.ts src
npx prettier --write src
```

| Codemod              | For         | What it changes                                                                                                              |
| -------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `2.0.0-text-link.ts` | 1.x → 2.0.0 | `buttonVariants({ variant: "link" })` → `textLinkVariants()`, `<Button variant="link">` → `variant="ghost"`, and the imports |

A new codemod gets a fixture pair in `__testfixtures__/` (`<name>.input.tsx`, `<name>.output.tsx`). `pnpm test:codemods` (in CI) runs it on the input and compares with the output after Prettier.
