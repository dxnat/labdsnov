// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=7-30
// source=@hugeicons/core-free-icons
// component=Mail01Icon
import figma from "figma"

// Icon/Mail in Figma is Hugeicons Mail01Icon. metadata.props.icon lets parent
// templates (Button) name the icon themselves, e.g. to add data-icon.
export default {
  example: figma.code`<HugeiconsIcon icon={Mail01Icon} />`,
  imports: [
    'import { HugeiconsIcon } from "@hugeicons/react"',
    'import { Mail01Icon } from "@hugeicons/core-free-icons"',
  ],
  id: "icon-mail",
  metadata: { nestable: true, props: { icon: "Mail01Icon" } },
}
