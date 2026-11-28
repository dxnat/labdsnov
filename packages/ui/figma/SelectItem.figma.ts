// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=10-131
// source=packages/ui/src/components/Select/Select.tsx
// component=SelectItem
import figma from "figma"

const instance = figma.selectedInstance

const label = instance.getString("Label")
// Highlighted and Selected are runtime states (pointer focus, current value).
const disabled = instance.getEnum("State", {
  Default: false,
  Highlighted: false,
  Selected: false,
  Disabled: true,
})

export default {
  example: figma.code`<SelectItem value="${label}"${disabled ? " disabled" : ""}>${label}</SelectItem>`,
  imports: ['import { SelectItem } from "@designil/labdsnov"'],
  id: "select-item",
  metadata: { nestable: true },
}
