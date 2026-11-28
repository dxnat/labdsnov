// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=7-10
// source=@hugeicons/core-free-icons
// component=Add01Icon
import figma from "figma"

// Icon/Add in Figma is Hugeicons Add01Icon. metadata.props.icon lets parent
// templates (Button) name the icon themselves, e.g. to add data-icon.
export default {
  example: figma.code`<HugeiconsIcon icon={Add01Icon} />`,
  imports: [
    'import { HugeiconsIcon } from "@hugeicons/react"',
    'import { Add01Icon } from "@hugeicons/core-free-icons"',
  ],
  id: "icon-add",
  metadata: { nestable: true, props: { icon: "Add01Icon" } },
}
