// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=7-13
// source=@hugeicons/core-free-icons
// component=ArrowRight01Icon
import figma from "figma"

// Icon/Arrow Right in Figma is Hugeicons ArrowRight01Icon. metadata.props.icon lets parent
// templates (Button) name the icon themselves, e.g. to add data-icon.
export default {
  example: figma.code`<HugeiconsIcon icon={ArrowRight01Icon} />`,
  imports: [
    'import { HugeiconsIcon } from "@hugeicons/react"',
    'import { ArrowRight01Icon } from "@hugeicons/core-free-icons"',
  ],
  id: "icon-arrow-right",
  metadata: { nestable: true, props: { icon: "ArrowRight01Icon" } },
}
