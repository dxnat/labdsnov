// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=12-120
// source=packages/ui/src/components/Field/Field.tsx
// component=Field
import figma from "figma"

const instance = figma.selectedInstance

const label = instance.getString("Label")
// Each variant names its nested control layer after the control.
const layer =
  instance.getEnum("Control", {
    Checkbox: "Checkbox",
    Radio: "Radio",
    Switch: "Switch",
  }) ?? "Checkbox"

let control
const nested = instance.findInstance(layer)
if (nested && nested.type === "INSTANCE") {
  control = nested.executeTemplate().example
}

// The control needs id="choice" to match htmlFor (Field doesn't link them).
export default {
  example: figma.code`<Field orientation="horizontal">
  ${control}
  <FieldLabel htmlFor="choice">${label}</FieldLabel>
</Field>`,
  imports: ['import { Field, FieldLabel } from "@designil/labdsnov"'],
  id: "choice-field",
  metadata: { nestable: true },
}
