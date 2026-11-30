import { readFileSync } from "node:fs"

import { expect, test } from "@playwright/test"

// One screenshot per story, compared with the baseline in
// visual/visual.spec.ts-snapshots/. Baselines are made on Linux in CI (run the
// "Visual" workflow with "update baselines"), so a Mac run only compares
// against its own local files, which are not committed.
type Entry = { id: string; type: string; title: string; name: string }
const index = JSON.parse(
  readFileSync(
    new URL("../storybook-static/index.json", import.meta.url),
    "utf8"
  )
) as { entries: Record<string, Entry> }

const stories = Object.values(index.entries).filter((e) => e.type === "story")

for (const story of stories) {
  test(`${story.title} / ${story.name}`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${story.id}&viewMode=story`)
    // Popups (Dialog, Drawer, menus) render in a portal outside the root, so
    // wait for Storybook to finish rendering rather than for the root to show.
    await page.locator("#storybook-root").waitFor({ state: "attached" })
    await page.waitForLoadState("networkidle")
    await page.evaluate(() => document.fonts.ready)
    await expect(page).toHaveScreenshot(`${story.id}.png`, {
      fullPage: true,
      animations: "disabled",
      maxDiffPixelRatio: 0.01,
    })
  })
}
