import type { Preview } from "@storybook/nextjs-vite"
import { withThemeByClassName } from "@storybook/addon-themes"

// Same stylesheet consumers import, then Storybook-only utilities for layout.
import "@designil/labdsnov/styles.css"
import "./preview.css"

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: { expanded: true, sort: "requiredFirst" },
    // A WCAG violation found by axe fails the story in `pnpm test:storybook`.
    a11y: {
      test: "error",
      // Base UI's focus guards are aria-hidden on purpose and only bounce
      // focus back into a popup; axe reports them as aria-hidden-focus.
      context: { exclude: ["[data-base-ui-focus-guard]"] },
    },
    options: {
      storySort: {
        order: [
          "Overview",
          "Guides",
          ["Getting started", "Contributing", "Migrating"],
          "Foundations",
          [
            "Colors",
            "Component tokens",
            "Typography",
            "Radius",
            "Accessibility",
          ],
          "Components",
        ],
      },
    },
  },
  decorators: [
    // Toggles the `.dark` class on <html>, like next-themes does in the app.
    withThemeByClassName({
      themes: { light: "", dark: "dark" },
      defaultTheme: "light",
    }),
  ],
}

export default preview
