// url=https://www.figma.com/design/QsKWb3A53lIh4QBDnAkGHh/labdsnov?node-id=7-26
// source=@hugeicons/core-free-icons
// component=Search01Icon
import figma from "figma"

// Icon/Search in Figma is Hugeicons Search01Icon. metadata.props.icon lets parent
// templates (Button) name the icon themselves, e.g. to add data-icon.
export default {
  example: figma.code`<HugeiconsIcon icon={Search01Icon} />`,
  imports: [
    'import { HugeiconsIcon } from "@hugeicons/react"',
    'import { Search01Icon } from "@hugeicons/core-free-icons"',
  ],
  id: "icon-search",
  metadata: { nestable: true, props: { icon: "Search01Icon" } },
}
