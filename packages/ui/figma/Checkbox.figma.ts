// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=12-51
// source=packages/ui/src/components/Checkbox/Checkbox.tsx
// component=Checkbox
import figma from "figma"

const instance = figma.selectedInstance

const checked = instance.getEnum("Checked", {
  False: "",
  True: " defaultChecked",
  Indeterminate: " indeterminate",
})
const state = instance.getEnum("State", {
  Default: "",
  Focus: "",
  Invalid: " aria-invalid",
  Disabled: " disabled",
})

export default {
  example: figma.code`<Checkbox${checked}${state} />`,
  imports: ['import { Checkbox } from "@designil/labdsnov"'],
  id: "checkbox",
  metadata: { nestable: true },
}
