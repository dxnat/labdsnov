import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { usageDoc } from "../../storybook/usageDoc"

import { Card, CardContent, CardHeader, CardTitle } from "../Card"
import { TextLink, textLinkVariants } from "./TextLink"
import guidelines from "./TextLink.md?raw"

const meta = {
  title: "Components/TextLink",
  component: TextLink,
  tags: ["autodocs"],
  // Usage guidelines from the doc beside the component, shown on the Docs page.
  parameters: { docs: { description: { component: usageDoc(guidelines) } } },
  args: { href: "#statement", children: "ดูรายการเดินบัญชี" },
  argTypes: { className: { control: "text" } },
} satisfies Meta<typeof TextLink>

export default meta
type Story = StoryObj<typeof meta>

/** It's a real link: role `link`, its `href`, and reachable with Tab. */
export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: "ดูรายการเดินบัญชี" })
    await expect(link).toHaveAttribute("href", "#statement")
    await userEvent.tab()
    await expect(link).toHaveFocus()
  },
}

/** Inside a sentence it keeps the paragraph's size and line height. */
export const InText: Story = {
  render: () => (
    <p className="max-w-sm text-sm leading-6">
      ยอดเงินอัปเดตทุกวันทำการ ถ้าตัวเลขไม่ตรงกับที่คาดไว้{" "}
      <TextLink href="#contact">ติดต่อฝ่ายบริการสมาชิก</TextLink> ได้ทุกวันจันทร์ถึงศุกร์
    </p>
  ),
}

/** On its own line under a card's content, e.g. to go to the full list. */
export const InCard: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>เงินสมทบล่าสุด</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-start gap-3">
        <p className="text-sm">฿4,500 เมื่อ 1 พ.ย. 2569</p>
        <TextLink href="#contributions">ดูเงินสมทบทั้งหมด</TextLink>
      </CardContent>
    </Card>
  ),
}

/**
 * A framework link goes in `render`, so the element stays the framework's
 * (here a plain `<a>` stands in for Next.js `<Link>`). `textLinkVariants()`
 * gives the same look as a class string.
 */
export const WithRender: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-3">
      <TextLink render={<a href="#funds" data-router-link="" />}>
        ดูกองทุนทั้งหมด
      </TextLink>
      <a href="#plans" className={textLinkVariants()}>
        เปรียบเทียบแผนการลงทุน
      </a>
    </div>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "ดูกองทุนทั้งหมด" })
    await expect(link).toHaveAttribute("data-router-link")
    await expect(link).toHaveAttribute("href", "#funds")
  },
}

export const DarkMode: Story = {
  globals: { theme: "dark" },
  render: InText.render,
}
