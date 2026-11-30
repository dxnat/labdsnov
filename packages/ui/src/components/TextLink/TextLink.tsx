"use client"

import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"

import styles from "./TextLink.module.css"

/**
 * Class names for the text-link look. Use on a link that renders through
 * another component, e.g. a Next.js `<Link className={textLinkVariants()}>`.
 */
function textLinkVariants({ className }: { className?: string } = {}) {
  return cn(styles.root, className)
}

/**
 * A link inside text or on its own line, such as "ดูรายการทั้งหมด" (see all).
 * Renders an `<a>`. For a framework link, pass it to `render`:
 * `<TextLink render={<Link href="/funds" />}>ดูกองทุนทั้งหมด</TextLink>`.
 */
function TextLink({
  className,
  render,
  ...props
}: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      { className: textLinkVariants({ className }) },
      props
    ),
    render,
    state: { slot: "text-link" },
  })
}

export { TextLink, textLinkVariants }
