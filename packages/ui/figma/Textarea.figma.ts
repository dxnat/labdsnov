// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=10-63
// source=packages/ui/src/components/Textarea/Textarea.tsx
// component=Textarea
import figma from "figma"

const instance = figma.selectedInstance

const value = instance.getString("Value")
const state = instance.getEnum("State", {
  Placeholder: "placeholder",
  Filled: "filled",
  Focus: "focus",
  Invalid: "invalid",
  Disabled: "disabled",
})

const asPlaceholder = state === "placeholder" || state === "disabled"

export default {
  example: figma.code`<Textarea${asPlaceholder ? figma.code` placeholder="${value}"` : figma.code` defaultValue="${value}"`}${state === "invalid" ? " aria-invalid" : ""}${state === "disabled" ? " disabled" : ""} />`,
  imports: ['import { Textarea } from "@designil/labdsnov"'],
  id: "textarea",
  metadata: { nestable: true },
}
