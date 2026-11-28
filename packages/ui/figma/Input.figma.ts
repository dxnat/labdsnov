// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=10-52
// source=packages/ui/src/components/Input/Input.tsx
// component=Input
import figma from "figma"

const instance = figma.selectedInstance

const value = instance.getString("Value")
const variant = instance.getEnum("Variant", {
  Filled: "filled",
  Outline: "outline",
})
const state = instance.getEnum("State", {
  Placeholder: "placeholder",
  Filled: "filled",
  Focus: "focus",
  Invalid: "invalid",
  Disabled: "disabled",
})

// Placeholder and Disabled show the Value as placeholder text; the other
// states show it as a typed value.
const asPlaceholder = state === "placeholder" || state === "disabled"

export default {
  example: figma.code`<Input${variant !== "filled" ? figma.code` variant="${variant}"` : ""}${asPlaceholder ? figma.code` placeholder="${value}"` : figma.code` defaultValue="${value}"`}${state === "invalid" ? " aria-invalid" : ""}${state === "disabled" ? " disabled" : ""} />`,
  imports: ['import { Input } from "@designil/labdsnov"'],
  id: "input",
  metadata: { nestable: true },
}
