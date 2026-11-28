// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=7-16
// source=@hugeicons/core-free-icons
// component=ArrowDown01Icon
import figma from "figma"

// Icon/Arrow Down in Figma is Hugeicons ArrowDown01Icon. metadata.props.icon lets parent
// templates (Button) name the icon themselves, e.g. to add data-icon.
export default {
  example: figma.code`<HugeiconsIcon icon={ArrowDown01Icon} />`,
  imports: [
    'import { HugeiconsIcon } from "@hugeicons/react"',
    'import { ArrowDown01Icon } from "@hugeicons/core-free-icons"',
  ],
  id: "icon-arrow-down",
  metadata: { nestable: true, props: { icon: "ArrowDown01Icon" } },
}
