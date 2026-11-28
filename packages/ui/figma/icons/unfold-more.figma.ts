// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=7-39
// source=@hugeicons/core-free-icons
// component=UnfoldMoreIcon
import figma from "figma"

// Icon/Unfold More in Figma is Hugeicons UnfoldMoreIcon. metadata.props.icon lets parent
// templates (Button) name the icon themselves, e.g. to add data-icon.
export default {
  example: figma.code`<HugeiconsIcon icon={UnfoldMoreIcon} />`,
  imports: [
    'import { HugeiconsIcon } from "@hugeicons/react"',
    'import { UnfoldMoreIcon } from "@hugeicons/core-free-icons"',
  ],
  id: "icon-unfold-more",
  metadata: { nestable: true, props: { icon: "UnfoldMoreIcon" } },
}
