// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=10-114
// source=packages/ui/src/components/Select/Select.tsx
// component=Select
import figma from "figma"

// The Figma component is the closed trigger. The snippet gives the whole
// Select so it can be pasted as is; replace the example item with real ones.
const instance = figma.selectedInstance

const value = instance.getString("Value")
const size = instance.getEnum("Size", {
  Default: "default",
  SM: "sm",
})
const state = instance.getEnum("State", {
  Placeholder: "placeholder",
  Selected: "selected",
  Focus: "focus",
  Invalid: "invalid",
  Disabled: "disabled",
})

const selected = state !== "placeholder" && state !== "disabled"

export default {
  example: figma.code`<Select${selected ? figma.code` defaultValue="${value}"` : ""}${state === "disabled" ? " disabled" : ""}>
  <SelectTrigger${size !== "default" ? figma.code` size="${size}"` : ""}${state === "invalid" ? " aria-invalid" : ""}>
    <SelectValue${selected ? "" : figma.code` placeholder="${value}"`} />
  </SelectTrigger>
  <SelectContent>
    ${selected ? figma.code`<SelectItem value="${value}">${value}</SelectItem>` : figma.code`<SelectItem value="option">ตัวเลือก</SelectItem>`}
  </SelectContent>
</Select>`,
  imports: [
    'import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@designil/labdsnov"',
  ],
  id: "select",
  metadata: { nestable: true },
}
