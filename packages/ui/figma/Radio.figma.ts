// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=12-64
// source=packages/ui/src/components/RadioGroup/RadioGroup.tsx
// component=RadioGroupItem
import figma from "figma"

const instance = figma.selectedInstance

// Checked has no prop on the item: the RadioGroup's value (or defaultValue)
// decides which item is selected, so the snippet only notes it.
const checked = instance.getEnum("Checked", { False: false, True: true })
const state = instance.getEnum("State", {
  Default: "",
  Focus: "",
  Invalid: " aria-invalid",
  Disabled: " disabled",
})

export default {
  example: checked
    ? figma.code`<RadioGroupItem value="option"${state} /> {/* เลือกอยู่: ใส่ defaultValue="option" ที่ RadioGroup */}`
    : figma.code`<RadioGroupItem value="option"${state} />`,
  imports: ['import { RadioGroupItem } from "@designil/labdsnov"'],
  id: "radio",
  metadata: { nestable: true },
}
