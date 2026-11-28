// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=7-35
// source=@hugeicons/core-free-icons
// component=Delete02Icon
import figma from "figma"

// Icon/Delete in Figma is Hugeicons Delete02Icon. metadata.props.icon lets parent
// templates (Button) name the icon themselves, e.g. to add data-icon.
export default {
  example: figma.code`<HugeiconsIcon icon={Delete02Icon} />`,
  imports: [
    'import { HugeiconsIcon } from "@hugeicons/react"',
    'import { Delete02Icon } from "@hugeicons/core-free-icons"',
  ],
  id: "icon-delete",
  metadata: { nestable: true, props: { icon: "Delete02Icon" } },
}
