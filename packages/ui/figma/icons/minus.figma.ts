// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=7-22
// source=@hugeicons/core-free-icons
// component=MinusSignIcon
import figma from "figma"

// Icon/Minus in Figma is Hugeicons MinusSignIcon. metadata.props.icon lets parent
// templates (Button) name the icon themselves, e.g. to add data-icon.
export default {
  example: figma.code`<HugeiconsIcon icon={MinusSignIcon} />`,
  imports: [
    'import { HugeiconsIcon } from "@hugeicons/react"',
    'import { MinusSignIcon } from "@hugeicons/core-free-icons"',
  ],
  id: "icon-minus",
  metadata: { nestable: true, props: { icon: "MinusSignIcon" } },
}
