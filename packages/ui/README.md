# @designil/labdsnov

A Thai-first React design system: [shadcn/ui](https://ui.shadcn.com) components built on [Base UI](https://base-ui.com), styled with Tailwind CSS v4 CSS modules, with colour tokens that pass WCAG 2.2 AA in light and dark mode.

47 components, from `Accordion` to `Tooltip`. UI copy is Thai, and dates use the Thai Buddhist year (e.g. "13 พ.ย. 2569").

## Install

```bash
pnpm add @designil/labdsnov
# or: npm install @designil/labdsnov
```

Peer dependencies: `react` 19 and `react-dom` 19. It works in any React 19 app (Next.js, Vite, …).

The libraries the components are built on (`@base-ui/react`, `sonner`, `react-day-picker`, `date-fns`, `input-otp`, `recharts`, Hugeicons) are regular dependencies and install with the package. Your app doesn't need Tailwind.

## Stylesheet setup

Import the stylesheet **once**, at the root of your app, before your own CSS:

```tsx
// app/layout.tsx (Next.js) or src/main.tsx (Vite)
import "@designil/labdsnov/styles.css"
import "./globals.css" // your styles come after, so they can override
```

`styles.css` contains:

- **Design tokens**: semantic colour and radius variables on `:root` and `.dark`, plus component tokens (`--button-primary-bg`, `--field-border`, …) that point at them.
- Tailwind's theme variables and **preflight** (a CSS reset), so components look the same with or without Tailwind in your app.
- **Base defaults** in `@layer base`: border colours, `body` background and text colour, the sans font on `html`, `--font-heading` on `h1`–`h6`.
- The **compiled component styles**, in the `components` cascade layer.

It ships no Tailwind utility classes. If your app uses Tailwind, utilities you pass through `className` always win over component styles.

Then, in your app:

- **Heading font**: set the `--font-heading` CSS variable on `<html>`. The `labdsnovweek1` app uses IBM Plex Sans Thai via `next/font` with `variable: "--font-heading"`. Body text uses the system font stack.
- **Dark mode**: add the `dark` class to `<html>` (for example with `next-themes` and `attribute="class"`).
- **Toasts and tooltips**: if you use them, mount `<Toaster />` and `<TooltipProvider>` once near the root.
- **Theming**: override any token after the import, e.g. `:root { --primary: oklch(0.55 0.2 260); }`. Re-check contrast when you change colours.

## For AI agents (prototypes, screens, designs)

The package ships a machine-readable context layer in the [Design System Doc Spec](https://designsystemdocspec.org) (DSDS) format. Before building UI with these components, an agent should read:

1. `node_modules/@designil/labdsnov/src/index.dsds.yaml`: app setup and the rules every screen shares (accessibility, Thai copy, Buddhist-year dates, composition).
2. `node_modules/@designil/labdsnov/src/components/<Name>/<Name>.dsds.yaml` for each component it uses: when to use it and what to use instead, rules with a strength (`must` … `must-not`), the variants and sizes that exist, and pairings to avoid.

`must` / `must-not` rules are hard limits. Items under "Open decisions" aren't settled, so don't guess them. The Thai usage doc for each component (`<Name>.md`) sits beside its `.dsds.yaml`.

The package also ships `llms.txt`, an index of every doc and component file in it. For Claude Code and other agents that read skills, this repo has a `labdsnov` skill that tells the agent to read the installed version's files first:

```bash
npx skills add dxnat/labdsnov
```

To point your app's agent at it, add something like this to your `AGENTS.md` or `CLAUDE.md`:

```md
Before building UI with @designil/labdsnov, read node_modules/@designil/labdsnov/src/index.dsds.yaml,
then the <Name>.dsds.yaml of every component you use. Follow must/must-not rules; use `alternatives`
when a when-to-use rule rules a component out.
```

## Example

```tsx
// app/layout.tsx
import { IBM_Plex_Sans_Thai } from "next/font/google"
import { Toaster, TooltipProvider } from "@designil/labdsnov"
import "@designil/labdsnov/styles.css"

const heading = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["500", "600"],
  variable: "--font-heading",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th" className={heading.variable}>
      <body>
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
      </body>
    </html>
  )
}
```

```tsx
// app/login/page.tsx
"use client"

import { Button, Field, FieldLabel, Input, toast } from "@designil/labdsnov"

export default function LoginPage() {
  return (
    <form
      style={{ display: "grid", gap: 16, maxWidth: 384 }}
      onSubmit={(event) => {
        event.preventDefault()
        toast.success("เข้าสู่ระบบแล้ว")
      }}
    >
      <Field>
        <FieldLabel htmlFor="email">อีเมล</FieldLabel>
        <Input id="email" type="email" autoComplete="email" required />
      </Field>
      <Button type="submit" fullWidth>
        เข้าสู่ระบบ
      </Button>
    </form>
  )
}
```

## Components

Accordion, Alert, AlertDialog, Avatar, Badge, Breadcrumb, Button, ButtonGroup, Calendar, Card, Chart, Checkbox, Collapsible, Combobox, DatePicker, Dialog, Drawer, DropdownMenu, Empty, Field, FundCard, HoverCard, Input, InputGroup, InputOTP, Kbd, Label, NavigationMenu, Pagination, Popover, Progress, RadioGroup, ScrollArea, Select, Separator, Skeleton, Slider, Spinner, Switch, Table, Tabs, Textarea, Toaster, Toggle, ToggleGroup, Tooltip.

Everything is imported from the package root (`@designil/labdsnov`). Client components already carry `"use client"`, so they work in React Server Component apps.

## Docs

The docs ship with the package and are written in Thai.

- **Component usage docs**: `src/components/<Name>/<Name>.md`, for example [Button](./src/components/Button/Button.md). Each covers when to use the component and when not to, its props and variants, content rules and the tokens it uses.
- **Guides and foundations** in [`docs/`](./docs):
  - [Getting started](./docs/GettingStarted.md): app setup, dark mode, customizing
  - [Colors](./docs/Colors.md) and [Component tokens](./docs/ComponentTokens.md): every token, light and dark
  - [Typography](./docs/Typography.md), [Radius](./docs/Radius.md)
  - [Accessibility](./docs/Accessibility.md): the WCAG 2.2 AA bar and every checked contrast pair
  - [Contributing](./docs/Contributing.md): adding a component or token

## Development

This package lives in the [labdsnov monorepo](https://github.com/dxnat/labdsnov), where Storybook shows every component.

```bash
pnpm --filter @designil/labdsnov build          # vite build (JS + dist/styles.css), then tsc (.d.ts)
pnpm --filter @designil/labdsnov typecheck
pnpm --filter @designil/labdsnov check:dist     # check the build output
pnpm --filter @designil/labdsnov pack:dry       # list what would be published
pnpm --filter @designil/labdsnov tokens:check   # WCAG AA contrast of every token pair
pnpm --filter @designil/labdsnov tokens:docs    # regenerate the token tables in docs/
```

## License

MIT
