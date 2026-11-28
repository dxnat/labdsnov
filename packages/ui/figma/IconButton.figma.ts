// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=8-915
// source=packages/ui/src/components/Button/Button.tsx
// component=Button
import figma from "figma"

const instance = figma.selectedInstance

const variant = instance.getEnum("Variant", {
  Default: "default",
  Outline: "outline",
  Secondary: "secondary",
  Ghost: "ghost",
  Destructive: "destructive",
})
const size = instance.getEnum("Size", {
  XS: "icon-xs",
  SM: "icon-sm",
  Default: "icon",
  LG: "icon-lg",
})
const disabled = instance.getEnum("State", {
  Default: false,
  Hover: false,
  Disabled: true,
})

const swap = instance.getInstanceSwap("Icon")
let iconCode
if (swap && swap.type === "INSTANCE") {
  iconCode = swap.executeTemplate().example
}

// An icon-only button needs a Thai aria-label (see Button.md); Figma has no
// text for it, so the snippet leaves a placeholder to replace.
export default {
  example: figma.code`<Button${variant !== "default" ? figma.code` variant="${variant}"` : ""} size="${size}" aria-label="ชื่อการกระทำ"${disabled ? " disabled" : ""}>
  ${iconCode}
</Button>`,
  imports: ['import { Button } from "@designil/labdsnov"'],
  id: "icon-button",
  metadata: { nestable: true },
}
