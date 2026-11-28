// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=12-109
// source=packages/ui/src/components/Field/Field.tsx
// component=Field
import figma from "figma"

const instance = figma.selectedInstance

const state = instance.getEnum("State", {
  Default: "default",
  Invalid: "invalid",
  Disabled: "disabled",
})
const description = instance.getString("Description")
const showDescription = instance.getBoolean("Show Description")

// The label is a nested Label instance; its template passes its text and
// required flag up so the field can write a FieldLabel.
let labelText = ""
let required = false
const label = instance.findInstance("Label")
if (label && label.type === "INSTANCE") {
  const props = label.executeTemplate().metadata?.props
  labelText = String(props?.label ?? "")
  required = props?.required === "true"
}

// The control is the nested "Input" layer, which designers can swap for a
// Select or Textarea; its own template renders it.
let control
const input = instance.findInstance("Input")
if (input && input.type === "INSTANCE") {
  control = input.executeTemplate().example
}

let errorText = ""
if (state === "invalid") {
  const error = instance.findText("Error")
  if (error && error.type === "TEXT") errorText = error.textContent
}

// Field doesn't link the parts itself (see Field.md): the snippet adds the id,
// htmlFor and aria-describedby on everything except the control, which gets
// id="field" and aria-describedby by hand.
export default {
  example: figma.code`<Field${state === "invalid" ? " data-invalid" : ""}${state === "disabled" ? ' data-disabled="true"' : ""}>
  <FieldLabel htmlFor="field"${required ? " required" : ""}>${labelText}</FieldLabel>
  ${control}
${
  showDescription
    ? figma.code`  <FieldDescription id="field-desc">${description}</FieldDescription>
`
    : ""
}${
    state === "invalid"
      ? figma.code`  <FieldError id="field-error">${errorText}</FieldError>
`
      : ""
  }</Field>`,
  imports: [
    'import { Field, FieldDescription, FieldError, FieldLabel } from "@designil/labdsnov"',
  ],
  id: "field",
  metadata: { nestable: true },
}
