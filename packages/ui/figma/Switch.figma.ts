// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=12-89
// source=packages/ui/src/components/Switch/Switch.tsx
// component=Switch
import figma from "figma"

const instance = figma.selectedInstance

const size = instance.getEnum("Size", { Default: "", SM: ' size="sm"' })
const checked = instance.getEnum("Checked", {
  False: "",
  True: " defaultChecked",
})
const state = instance.getEnum("State", {
  Default: "",
  Focus: "",
  Disabled: " disabled",
})

export default {
  example: figma.code`<Switch${size}${checked}${state} />`,
  imports: ['import { Switch } from "@designil/labdsnov"'],
  id: "switch",
  metadata: { nestable: true },
}
