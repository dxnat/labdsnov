// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=7-19
// source=@hugeicons/core-free-icons
// component=Tick02Icon
import figma from "figma"

// Icon/Tick in Figma is Hugeicons Tick02Icon. metadata.props.icon lets parent
// templates (Button) name the icon themselves, e.g. to add data-icon.
export default {
  example: figma.code`<HugeiconsIcon icon={Tick02Icon} />`,
  imports: [
    'import { HugeiconsIcon } from "@hugeicons/react"',
    'import { Tick02Icon } from "@hugeicons/core-free-icons"',
  ],
  id: "icon-tick",
  metadata: { nestable: true, props: { icon: "Tick02Icon" } },
}
