// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=8-674
// source=packages/ui/src/components/Button/Button.tsx
// component=Button
import figma from "figma"

const instance = figma.selectedInstance

const label = instance.getString("Label")
const variant = instance.getEnum("Variant", {
  Default: "default",
  Outline: "outline",
  Secondary: "secondary",
  Ghost: "ghost",
  Destructive: "destructive",
  Link: "link",
})
const size = instance.getEnum("Size", {
  XS: "xs",
  SM: "sm",
  Default: "default",
  LG: "lg",
})
// Hover and Focus are interaction states with no prop.
const disabled = instance.getEnum("State", {
  Default: false,
  Hover: false,
  Focus: false,
  Disabled: true,
})

// Icons sit inside the button as children with data-icon, which tightens the
// padding on that side. The icon templates expose their Hugeicons name in
// metadata.props.icon.
const iconNames: string[] = []
function icon(prop: string, show: string, side: string) {
  if (!instance.getBoolean(show)) return undefined
  const swap = instance.getInstanceSwap(prop)
  if (!swap || swap.type !== "INSTANCE") return undefined
  const result = swap.executeTemplate()
  const name = result.metadata?.props?.icon
  if (typeof name !== "string") return result.example
  iconNames.push(name)
  return figma.code`<HugeiconsIcon icon={${name}} data-icon="${side}" />`
}
const start = icon("Icon Start", "Show Icon Start", "inline-start")
const end = icon("Icon End", "Show Icon End", "inline-end")

const attrs = figma.code`${variant !== "default" ? figma.code` variant="${variant}"` : ""}${size !== "default" ? figma.code` size="${size}"` : ""}${disabled ? " disabled" : ""}`

const imports = ['import { Button } from "@designil/labdsnov"']
if (iconNames.length)
  imports.push(
    'import { HugeiconsIcon } from "@hugeicons/react"',
    `import { ${[...new Set(iconNames)].join(", ")} } from "@hugeicons/core-free-icons"`
  )

export default {
  example:
    start || end
      ? figma.code`<Button${attrs}>
  ${
    start
      ? figma.code`${start}
  `
      : ""
  }${label}${
    end
      ? figma.code`
  ${end}`
      : ""
  }
</Button>`
      : figma.code`<Button${attrs}>${label}</Button>`,
  imports,
  id: "button",
  metadata: { nestable: true },
}
