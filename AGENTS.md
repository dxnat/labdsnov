# AGENTS.md

This file provides guidance to AI coding agents (Claude Code, Codex, etc.) working in this repository.

## Project

A pnpm monorepo for **`@designil/labdsnov`**, a public npm design system based on [shadcn/ui](https://ui.shadcn.com) (React 19 + TypeScript, Tailwind CSS v4). Its components come from the `labdsnovweek1` app ([dxnat/labdsnovweek1](https://github.com/dxnat/labdsnovweek1), `~/Desktop/labdsnovweek1`, a Next.js 16 prototype of a Thai-language superannuation member portal), which now installs this package. The app keeps its own copies, so the two codebases are separate.

- `packages/ui`: the library (Accordion, Alert, AlertDialog, Avatar, Badge, Breadcrumb, Button, ButtonGroup, Calendar, Card, Chart, Checkbox, Collapsible, Combobox, DatePicker, Dialog, Drawer, DropdownMenu, Empty, Field, FundCard, HoverCard, Input, InputGroup, InputOTP, Kbd, Label, NavigationMenu, Pagination, Popover, Progress, RadioGroup, ScrollArea, Select, Separator, Skeleton, Slider, Spinner, Switch, Table, Tabs, Textarea, TextLink, Toaster, Toggle, ToggleGroup, Tooltip). Most are ported from shadcn's `base-luma` style (the app's `components.json` style); FundCard is the app's own, and DatePicker composes Popover + Calendar + Button (shadcn only has a recipe for it).
- `apps/storybook`: Storybook 10 config only (private, not published). It renders the `*.stories.tsx` files that sit next to each component in `packages/ui`. Every component has stories; add one for each new component.
- Versions are managed with Changesets (`.changeset/`), starting from the stable 1.0.0 on npm. **CI publishes** (`.github/workflows/release.yml`, see `RELEASING.md`). A push to `develop` publishes `x.y.z-beta.N` under the `beta` dist-tag. A push to `main` opens the "chore: version packages" PR, and merging that PR publishes `x.y.z` under `latest`. Agents never run `npm publish`, `pnpm publish`, `changeset publish` or `changeset version` locally. They never commit snapshot versions and never edit the Version Packages PR by hand. They add a changeset (`pnpm changeset`) to every PR that changes what ships. Feature PRs go into `develop`, hotfixes into `main`.

## Guides and Foundations docs (read first)

`packages/ui/docs/` holds the docs that aren't about one component, in Thai, shown in Storybook under **Guides** and **Foundations** (each `X.md` has an `X.mdx` wrapper):

- `GettingStarted.md`: app setup (styles, `--font-heading`, dark mode, `Toaster` / `TooltipProvider`, customizing, Tailwind in the app)
- `Contributing.md`: how to add a component or token, styling rules, doc sections, stories, checks before a PR
- `Colors.md`, `ComponentTokens.md`: every token with light and dark values. `Typography.md`, `Radius.md`
- `Accessibility.md`: the WCAG AA bar, focus and invalid states, and every checked contrast pair with its ratio

The tables between `<!-- generated:NAME -->` markers are written by `pnpm tokens:docs` (`packages/ui/scripts/tokens.mjs`) from `packages/tokens/tokens.css`. Don't edit them by hand. The script also holds the Thai description of every token and the list of contrast pairs. `pnpm tokens:docs` fails if a token has no description.

## Building UI, prototypes or designs with the library (read first)

Before you build a screen, prototype, story or Figma design with these components (here, in the `labdsnovweek1` app, or with the Figma MCP tools), read the context layer, in this order:

1. `packages/ui/src/index.dsds.yaml`: app setup, then the `shared` rules every screen follows. These are accessibility (`shared-a11y`), Thai copy and Buddhist-era dates (`shared-content`) and composition (`shared-composition`: `render` not `asChild`, links that look like buttons).
2. For each component you plan to use, `components/<Name>/<Name>.dsds.yaml`. Read its `when-to-use` section first. If a `must-not` or `should-not` item matches your case, use the component in its `alternatives` instead. Then read the how-to-use and Accessibility sections, `traits` (the only variants and sizes that exist) and `combos` (pairings to avoid).
3. `<Name>.md` when you need the token tables or a longer example.

While building:

- `must` / `must-not` rules are hard limits. `should` / `should-not` rules are defaults; if you break one, say why.
- Use only variants, sizes and parts listed in `traits` and the anatomy definitions. Don't invent props. If the design needs something missing, mark the gap and ask; don't fake it with `className`.
- Write UI copy in Thai with the Buddhist year, as the `shared-content` rules say.
- Items under "Open decisions" are unresolved. Don't decide them; list the ones your design depends on.
- When you hand the work over, list the `must` rules you checked and any rule you couldn't meet.

## Component usage docs (read first)

Every component has a usage doc beside it: `packages/ui/src/components/<Name>/<Name>.md`, for every component listed above. They're written in Thai for designers and AI agents building UI.

- **Before using or changing a component, read its `<Name>.md`.** It says when to use it, when not to and what to use instead, which props, variants and sizes exist, the content rules (labels, button order, Thai copy) and which tokens it uses. Follow it when you build UI with the library, e.g. in stories or in the `labdsnovweek1` app.
- Items marked `TODO` are open design decisions. Don't fill them in by guessing: ask, or leave the TODO in place.
- **Keep the doc in sync.** When you add, rename or remove a prop, variant, size or token use, or change behaviour, update the matching `<Name>.md` in the same change.
- **Storybook shows them.** Each story file imports its doc (`import guidelines from "./<Name>.md?raw"`) and passes it through `usageDoc()` (`src/storybook/usageDoc.ts`, which drops the `# Title` line and unlinks relative `.md` links) into `parameters.docs.description.component`, so the doc appears at the top of the component's Docs page. `src/storybook/` is Storybook-only and excluded from `tsconfig.build.json`.
- **New components need one.** Follow the existing docs' sections: Purpose (one line), Import and usage (the shared one-time app setup plus an import and a minimal snippet), When to use, When not to use, Props and variants (only ones that exist), Tokens used (a "Component tokens" table for the component's own tokens, then a "Semantic tokens" table with light and dark values from `packages/tokens/tokens.css`), and one example taken from the stories. Leave out implementation details (exports, data attributes, CSS utilities), and mark anything unsure as `TODO`.

## Context layer (DSDS, read first)

Each component also has `packages/ui/src/components/<Name>/<Name>.dsds.yaml`, in English. It follows the [Design System Doc Spec](https://designsystemdocspec.org) (DSDS) 0.23.2, and `packages/ui/src/index.dsds.yaml` ties the files together. That base document holds the `labdsnov` system entry, the rules every component shares (`shared-a11y`, `shared-content`, `shared-composition`, `shared-testing`) and a `rel: file` ref to every component file. The `.md` usage doc is the page people read. The `.dsds.yaml` holds the same design knowledge as structured, checkable rules for agents and tools:

- **guidelines**: `framing: when-to-use` (with `alternatives` pointing at the component to use instead) and how-to-use. Every rule has a `level` (`must` / `should` / `may` / `should-not` / `must-not`; treat `must`/`must-not` as hard limits) and `checkedBy`. Where they apply, a rule also has `evidence` (the WCAG/APG criterion, the contrast ratio from `tokens:check`) and `checks` (`./<Name>.stories.tsx#Story` for a play function, `scripts/tokens.mjs` for contrast). A rule that repeats a shared one points at it with `rel: same-as`.
- **traits / combos**: variants and states named exactly as the props are. Combos are pairings to avoid.
- **definitions**: anatomy, keyboard and states. **Open decisions**: the `.md`'s TODOs. Don't resolve them by guessing.
- Prose is English. Real UI copy (labels, `aria-label`, messages, dates) stays Thai, in quotes.
- Token values are never copied here: they live in `packages/tokens/tokens.css`.

Keep it in sync like the `.md`: when you change a prop, variant, size, behaviour or story name, update `<Name>.dsds.yaml` in the same change. A new component needs a `.dsds.yaml` and a `rel: file` ref in `index.dsds.yaml`. `pnpm dsds:check` (`packages/ui/scripts/dsds.mjs`, run in CI) checks these things:

- the files validate against the vendored DSDS schema (`scripts/dsds/`, Apache-2.0)
- every `to`, `dsds:` link, file and story reference resolves
- `must`/`must-not` rules have `checkedBy`, and `automated` rules have a `checks` href
- every component has a when-to-use section
- each enum trait matches the `const <id>Class = { … }` lookup in the component source. A sub-part lookup maps to a prefixed trait id: `itemVariantClass` → `itemVariant`.

## Commands

```bash
pnpm install
pnpm build                          # every package (packages/ui: vite build, then tsc for .d.ts)
pnpm typecheck
pnpm lint                           # eslint (typescript-eslint + react-hooks) over the repo
pnpm format                         # prettier with prettier-plugin-tailwindcss
pnpm format:check                   # fail if any file isn't Prettier-formatted (CI runs this)
pnpm pack:dry                       # what @designil/labdsnov would publish
pnpm changeset                      # add a changeset for a change that ships in packages/ui
pnpm tokens:check                   # WCAG AA contrast of every token pair, light and dark (exit 1 on failure)
pnpm tokens:docs                    # regenerate the token and contrast tables in packages/ui/docs
pnpm dsds:check                     # validate the DSDS context layer (.dsds.yaml) against the schema and the code
pnpm check:dist                     # after build: the "use client" list and dist/styles.css layers (see "Checking a build")
pnpm --filter @designil/labdsnov build        # one package
pnpm storybook                      # http://localhost:6006
pnpm test:storybook                 # every story in Chromium: render, play function, axe (CI runs this)
pnpm test:visual                    # after build-storybook: screenshot every story and compare with the baselines
pnpm build-storybook                # static build to apps/storybook/storybook-static
pnpm --filter @designil/labdsnov figma:parse     # check the Code Connect templates parse
pnpm --filter @designil/labdsnov figma:publish   # publish them to Figma (needs FIGMA_ACCESS_TOKEN)
```

There's no unit-test runner. Verify changes with typecheck, lint, build, `pnpm tokens:check`, by inspecting `packages/ui/dist/` (see "Checking a build"), and in Storybook: story `play` functions are interaction checks, shown as pass/fail in the Interactions panel.

**CI** (`.github/workflows/ci.yml`) runs on pull requests into `main` and `develop`, and `release.yml` calls it on every push to them: `format:check`, `lint`, `typecheck`, `tokens:check`, `dsds:check`, `build`, then `check:dist`. After those pass, `release.yml` does one of three things. On `develop`, its `beta` job versions an `x.y.z-beta.<run number>` snapshot in its own checkout (skipped when no changesets are pending), builds it and publishes it under `beta`, without committing. On `main`, its `stable` job either opens the Version Packages PR, or runs `pnpm release` (`packages/ui/scripts/release.mjs`). That script publishes only a version that isn't on npm yet, tags `vX.Y.Z`, creates the GitHub Release and syncs `main` into `develop`. Publishing uses npm Trusted Publishing, so there's no token. Run the same commands locally before opening a PR. A second CI job, "Storybook tests", runs every story in a browser with `pnpm test:storybook`: the story must render, its `play` function must pass, and axe must find no WCAG violations (a story with a known issue sets `parameters: { a11y: { test: "todo" } }` and a comment saying what's wrong, so it reports without failing). The "Visual" workflow screenshots every story from the static build (`pnpm build-storybook && pnpm test:visual`) and compares them with the baselines in `apps/storybook/visual/visual.spec.ts-snapshots/`. Baselines are made on Linux in CI only: the workflow commits them to the PR branch when there are none, or when the PR has the `update-visual-baselines` label. "Claude review" (`.github/workflows/claude-review.yml`) comments on each PR using the rules in `.github/claude-review.md`. "Storybook" (`storybook-pages.yml`) publishes `main`'s Storybook to https://dxnat.github.io/labdsnov/. When the `"use client"` list changes, update `EXPECTED_CLIENT` in `packages/ui/scripts/check-dist.mjs` as well as "Checking a build". `tokens.mjs` and `TokenSwatches` accept Prettier's multi-line `color-mix(…)` values in `theme.css`.

## Component conventions (`packages/ui/src/components/<Name>/`)

- **Base UI, not Radix.** Components wrap `@base-ui/react`. To render a custom element as a trigger/close, use the `render` prop (`<DialogTrigger render={<Button />}>`), not `asChild`. Icons are Hugeicons (`@hugeicons/react` + `@hugeicons/core-free-icons`), not lucide.
- **One folder per component:** `<Name>.tsx` + `<Name>.module.css` + `index.ts` + `<Name>.stories.tsx` + `<Name>.md` (usage doc in Thai, see "Component usage docs") + `<Name>.dsds.yaml` (context layer in English, see "Context layer"). Story files are excluded from `tsconfig.build.json`, and the Vite build only follows imports from `index.ts`, so they never reach `dist`. Storybook is a devDependency of `packages/ui` because stories import `storybook/test`.
- **`<Name>.tsx` has no Tailwind class strings.** It maps semantic props to module classes through a typed lookup (`const variantClass = { default: styles.variantDefault, … } as const`; the `XVariant` type is `keyof typeof variantClass`). It merges the caller's `className` last with `cn(styles.root, variantClass[variant], className)`, using the `cn` package (shadcn's clsx + tailwind-merge replacement), and sets `data-slot`/`data-variant`/`data-size`. To add a look, add a prop and a module class; there is no `cva`.
- **Colours in a module come from component tokens**, written as arbitrary-property utilities: `@apply bg-(--button-primary-bg) text-(--button-primary-fg);`. Don't use semantic colour utilities (`bg-primary`, `text-destructive/90`) for anything a designer would want to change per component. Add a token in `packages/tokens/tokens.css` instead, and list it in the doc's "Component tokens" table. Layout-only rules can still use semantic utilities (e.g. `bg-border` for a separator).
- **Focus and invalid states are shared**: `focus-visible:border-(--focus-ring) focus-visible:ring-2 focus-visible:ring-(--focus-ring)` (solid, not a faint halo), and `aria-invalid:border-(--invalid-border) aria-invalid:ring-3 aria-invalid:ring-(--invalid-ring) aria-invalid:focus-visible:ring-2 aria-invalid:focus-visible:ring-(--invalid-border)`, so an invalid field still shows focus. Destructive variants use the same focus ring.
- **`<Name>.module.css`** starts with `@reference "../../styles/reference.css";` and `@layer theme, base, components, utilities;`. All rules go in `@layer components { … }` using `@apply`, so a consumer's Tailwind utilities passed via `className` always win.
  - Don't `@apply` `dark:`, `group-*:` or `peer-*:` in modules, because CSS Modules would rename `.dark`/`.group`/`.peer`. Write `:global(.dark) .x { @apply … }` instead, and only for non-colour differences. A colour that differs by mode belongs in the component token's `.dark` value in `packages/tokens/tokens.css` (the `:global(.dark)` rules left in modules only tweak decorative popup outlines and sizes).
  - When porting a shadcn component that styles children through `group/…` (e.g. `group-data-vertical/tabs:`), use the child's own data attributes instead (Base UI puts `data-orientation`, `data-active`, `data-disabled` on each part, so `data-vertical:` works on the element itself), or a descendant rule between module classes for a parent's variant (`.listLine .trigger { @apply … }`). See `Tabs.module.css`.
  - When the parent is another component (e.g. Field styling a Checkbox inside it), match it through its `data-slot` attribute, which CSS Modules don't rename: `:where([data-slot="field"][data-disabled="true"]) .label`. See `Field.module.css`.
  - Keep state rules (focus, invalid, disabled) after variant rules.
- **Shipped UI copy is Thai** (e.g. the Dialog close label "ปิด"). FundCard formats AUD and dates with `Intl` in the `th-TH` locale.
- **Dates are Thai with the Buddhist year** (`th-TH`, e.g. "13 พ.ย. 2569"): FundCard, DatePicker and Calendar. Calendar takes month and weekday names from `react-day-picker/locale` `th` and formats captions, the year dropdown and day labels with `Intl`, because `date-fns` `th` uses the Gregorian year.
- **Links that look like buttons are `<a>` with `buttonVariants()`**, not `Button` with `render={<a />}`: Base UI's Button gives non-`<button>` elements `role="button"`, so screen readers stop calling them links (see Pagination).
- **Public API = `src/index.ts`.** Renaming or removing an export, prop or variant is a breaking change.
- **`"use client"`** goes on any component that calls hooks or React context (Badge, Breadcrumb, ButtonGroup, Calendar, Chart, Combobox, DatePicker, Dialog, Drawer, Field, InputOTP, Label, TextLink, Toaster, ToggleGroup). Base UI primitives already carry their own directive. Wrappers that only render Base UI parts (e.g. Button, Select, Tabs, Toggle, Slider) don't need it. ButtonGroup and TextLink need it for `useRender`, ToggleGroup for its context.

## Styles and tokens

- The token values live in their own package, **`@designil/labdsnov-tokens`** (`packages/tokens/tokens.css`): plain CSS custom properties, no Tailwind, so an app in any stack can install just the tokens. `@designil/labdsnov` depends on it (`workspace:^`) and `src/styles/theme.css` imports it, then adds the `dark` custom variant, the `tw-animate-css` + `shadcn/tailwind.css` imports and the `@theme inline` block. Tailwind inlines the import, so `dist/styles.css` still holds every token and apps that use the components install nothing extra. Tailwind v4 has no `tailwind.config`. Tokens come in three layers:
  - **Primitive tokens** (the first `:root` block): the raw palette, `--palette-<hue>-<step>` (e.g. `--palette-orange-700`, `--palette-olive-950`), one value each, no dark variant. Only semantic tokens may use them. Named on Tailwind's scale but prefixed `--palette-` so they never override Tailwind's `--color-*` in a consumer app; a value that is exactly Tailwind's keeps its step, an AA-tuned one takes the nearest free step (e.g. `olive-550`). `tokens.mjs` parses any `--palette-*` as a primitive and the docs table says which match Tailwind. Add one only when a semantic token needs a colour that doesn't exist.
  - **Semantic tokens** (`:root` / `.dark`): `var(--palette-…)` values. A translucent colour is its own primitive (`--palette-white-a10` = 10% opacity), not `color-mix()`: the build adds an opaque fallback for `color-mix()` in browsers without it: `--background`, `--primary`, `--muted-foreground`, `--destructive`, `--chart-1`…, mapped to Tailwind colours in `@theme inline`. `--border` is for decorative edges (cards, separators, tables). `--control-border` is for edges that show something is a field or control. `--ring` is the focus colour.
  - **Component tokens** (`:root, .dark`, with a `.dark` block for mode-specific values): `--button-primary-bg`, `--badge-success-fg`, `--field-border`, `--control-checked-bg`, `--switch-track`, `--tabs-indicator`, `--menu-item-highlight-bg`, `--tooltip-bg`, `--calendar-day-selected-bg` and so on, plus the shared states `--focus-ring`, `--invalid-border` and `--invalid-ring`. They point at semantic tokens. Mode differences (e.g. 10% vs 20% tints) live here, not in `:global(.dark)` rules.
- **Colours must pass WCAG 2.2 AA in both modes**: text ≥ 4.5:1 against its background (including tinted backgrounds and hover states); field and control edges, focus rings, checked states and chart series ≥ 3:1. Run `pnpm tokens:check` after any change to `packages/tokens/tokens.css`. When a new token puts text or an edge on a new background, add that pair to `CONTRAST_PAIRS` in `scripts/tokens.mjs`, then run `pnpm tokens:docs`.
- The colour values have been changed from the app's `src/app/globals.css` to meet that bar (muted text, destructive/success/warning, focus ring, dark-mode primary, chart colours, the new `--control-border`). TODO: copy them back to the app, or decide which one is the source of truth.
- `src/styles/reference.css` is used only at build time (`tailwindcss` + `theme.css`, which pulls in `tokens.css`) so modules can `@apply`. It emits nothing.
- `src/styles/index.css` is the shipped stylesheet entry. It contains static Tailwind theme variables, preflight, the tokens and the `@layer base` defaults, but **no utilities** (`source(none)`). Vite appends the compiled modules and writes `dist/styles.css`, exported as `@designil/labdsnov/styles.css`.
- Consumers must set `--font-heading` (the app uses IBM Plex Sans Thai via `next/font`) and use the `.dark` class for dark mode. Apps that use toasts or tooltips mount `<Toaster />` and `<TooltipProvider>` once near the root.

## Build (`packages/ui/vite.config.ts`)

- Vite library mode with `@tailwindcss/vite`: tsup/esbuild can't run Tailwind `@apply` inside CSS modules.
- ESM only, with `preserveModules`, so there's one output file per source file. Module classes are scoped as `labdsnov_[local]_[hash]`.
- Rollup strips module-level directives. The local `preserveUseClient` plugin re-adds `"use client"` to outputs whose source starts with it.
- Everything in `dependencies`/`peerDependencies` is external: `react` and `react-dom` are the only peers. Nothing may import `next/*`, because the root entry re-exports every component, so one Next import would break bundling in non-Next apps (FundCard uses a plain `<img>`). `sonner` (a dependency) powers Toaster; unlike shadcn's version it doesn't use `next-themes`, it follows the `.dark` class on `<html>`. Calendar uses `react-day-picker` + `date-fns`, InputOTP uses `input-otp`, Chart uses `recharts`. Types come from `tsc -p tsconfig.build.json`.

## Storybook (`apps/storybook`)

- **Framework:** `@storybook/nextjs-vite`, matching the `labdsnovweek1` app. The `styled-jsx` "Failed to resolve dependency" warning at startup is harmless.
- **Loads the library from source, not `dist`.** `.storybook/main.ts` aliases `@designil/labdsnov` → `packages/ui/src/index.ts` and `@designil/labdsnov/styles.css` → `src/styles/index.css`, and adds `@tailwindcss/vite`, so component edits hot-reload without `pnpm build`. `tsconfig.json` `paths` mirrors the alias for typechecking.
- **`.storybook/preview.ts`:**
  - imports `@designil/labdsnov/styles.css` exactly as a consumer would, then `preview.css`
  - `preview.css` adds Tailwind utilities for the tokens, for story layout and `className`-override stories. They're generated from `apps/storybook` plus an explicit `@source` for `packages/ui/src/**/*.stories.tsx`. It also sets `--font-heading` (IBM Plex Sans Thai, loaded in `preview-head.html`)
  - the `@storybook/addon-themes` toolbar toggles `.dark` on `<html>`; a story can force it with `globals: { theme: "dark" }`
- **Docs pages**: `.storybook/main.ts` also loads `packages/ui/docs/*.mdx`; `preview.ts` `storySort` puts Overview, Guides, Foundations, then Components. `docs/Overview.mdx` shows the component count and list from `src/storybook/ComponentIndex.tsx`, which globs every `components/*/<Name>.md` (count, name, Purpose line), so it updates itself when a component is added. MDX pages render their `.md` with `<Markdown>{usageDoc(doc, { keepTitle: true })}</Markdown>`. The colour pages add `TokenSwatches` (`src/storybook/TokenSwatches.tsx`), which parses `theme.css?raw` and shows light and dark values side by side.
- **Stories live next to the component** (`packages/ui/src/components/<Name>/<Name>.stories.tsx`) and import it relatively (`./Button`). Use only what the component's `index.ts` exports. `.storybook/main.ts` globs `packages/ui/src/**/*.stories.@(ts|tsx)`; restart Storybook after changing that glob. Follow `Button.stories.tsx`:
  - `tags: ["autodocs"]`, with `fn()` for event props
  - select controls built from `Object.keys({...} satisfies Record<XVariant, true>)`, so typecheck fails when a variant or size changes
  - one story per state (disabled, `aria-invalid`, `aria-expanded`, keyboard focus, dark), each with a `play` assertion where one makes sense
  - Thai copy, and an `aria-label` on icon-only buttons
- Hover and `:active` styles can't be forced in a story; check them by hand.
- **Play-function pitfalls** (each one caused a false failure):
  - **Typing:** `userEvent.type` changes an Input's value but never fires React's `onChange` on Base UI's `Input`. The same goes for Textarea, InputGroup, Combobox (filtering) and InputOTP (`input-otp`). Use `fireEvent.change(input, { target: { value } })` to check `onChange`. Focus, tab and click via `userEvent` are fine.
  - **Dialog:** the popup is portalled to `document.body`, so query it with `screen`, not `canvas`. Assert closing by state (trigger `aria-expanded="false"`, popup `data-closed`), not by the popup leaving the DOM. Base UI unmounts only after the exit animation, and animations pause when the page is hidden, e.g. a background tab or Claude's browser pane while the app is unfocused.
  - **Modal stories:** stories rendered with `defaultOpen` need `tags: ["!autodocs"]`, or the modal covers the Docs page.
  - **Animated popups (Tooltip, Toaster, Popover, Select, DropdownMenu):** assert open/closed by state (`data-open` / `data-closed`, `aria-expanded`) or presence, never `toBeVisible()`: they fade in, and animations pause in a hidden page. A tooltip opened by keyboard focus also needs the page itself to have focus.
  - **Disabled controls:** disabled styles set `pointer-events: none`, so `userEvent.click` on them throws instead of doing nothing. Check by keyboard or by `aria-disabled` / computed style (see the Tabs `DisabledTab` story).
- **Static files:** `.storybook/main.ts` `staticDirs: ["../public"]` serves `apps/storybook/public`. The FundCard stories use `/funds/*.svg`, copied from the app's `public/funds`.
- **Storybook `date` controls yield a timestamp:** convert to `Date` in the story's `render` (see `FundCard.stories.tsx`).

## Code Connect (`packages/ui/figma`)

- Dev Mode in the Figma file ([labdsnov](https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov)) shows code for each component from a parserless template: `packages/ui/figma/<Name>.figma.ts` (icons in `figma/icons/`). Each one starts with `// url=` (the component set's node), `// source=` and `// component=`, and its default export is a `` figma.code`…` `` snippet. Don't write `.figma.tsx` / `figma.connect()` files: that's the parser-based format.
- `packages/ui/figma.config.json` includes `figma/**/*.figma.ts`. The folder is outside `src`, so nothing in it reaches `dist`. `figma/tsconfig.json` loads `@figma/code-connect/figma-types`, and `pnpm typecheck` checks the templates through it.
- Map every Figma property to a real prop, or leave it out with a comment (e.g. Hover/Focus states). Omit default values (`variant="default"`). Nested instances are rendered with `executeTemplate()`, never hardcoded. Icon templates pass their Hugeicons name up in `metadata.props.icon`, and Label passes `label`/`required`, so Button and Field can write `data-icon` and `FieldLabel`.
- The Figma file is on a Professional plan: mappings can't be created through the Figma MCP server, so publish with the CLI (`figma:publish`, with a personal access token that has Code Connect write access in `FIGMA_ACCESS_TOKEN`). Renaming a Figma property or variant value breaks its template: update both together.

## Checking a build

- `grep -l '^"use client"' dist/components/*/*.js` should list exactly Badge, Breadcrumb, ButtonGroup, Calendar, Chart, Combobox, DatePicker, Dialog, Drawer, Field, InputOTP, Label, TextLink, Toaster, ToggleGroup.
- `dist/styles.css` should keep the layer order `properties < theme < base < components < utilities` and contain no plain utility classes (e.g. no `.flex{`).
- The Vite warning "Error when using sourcemap for reporting an error" on the `"use client"` files is expected.
