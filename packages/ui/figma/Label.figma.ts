// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=10-142
// source=packages/ui/src/components/Label/Label.tsx
// component=Label
import figma from "figma"

const instance = figma.selectedInstance

const label = instance.getString("Label")
const required = instance.getEnum("Required", { False: false, True: true })
// State=Disabled has no prop: Label dims itself next to a disabled control.

export default {
  example: figma.code`<Label${required ? " required" : ""}>${label}</Label>`,
  imports: ['import { Label } from "@designil/labdsnov"'],
  id: "label",
  // Field reads these to write a FieldLabel instead of a Label.
  metadata: {
    nestable: true,
    props: { label, required: required ? "true" : "false" },
  },
}
