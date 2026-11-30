// Runs each codemod on its __testfixtures__/<name>.input.tsx and compares the
// result with <name>.output.tsx, both formatted with the repo's Prettier
// config (jscodeshift's own line breaks don't matter, an app runs Prettier
// after a codemod anyway). `pnpm test:codemods`; CI runs it.
import { execFileSync } from "node:child_process"
import { copyFileSync, mkdtempSync, readdirSync, readFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

import * as prettier from "prettier"

const dir = fileURLToPath(new URL(".", import.meta.url))
const fixtures = join(dir, "__testfixtures__")
const format = async (code, filepath) =>
  prettier.format(code, {
    ...((await prettier.resolveConfig(filepath)) ?? {}),
    filepath,
  })

let failed = 0
for (const input of readdirSync(fixtures).filter((f) => f.endsWith(".input.tsx"))) {
  const name = input.replace(".input.tsx", "")
  const tmp = join(mkdtempSync(join(tmpdir(), "codemod-")), "file.tsx")
  copyFileSync(join(fixtures, input), tmp)
  execFileSync(
    "npx",
    ["jscodeshift", "--parser=tsx", "--silent", "-t", join(dir, `${name}.ts`), tmp],
    { stdio: "inherit" }
  )
  const expectedPath = join(fixtures, `${name}.output.tsx`)
  const actual = await format(readFileSync(tmp, "utf8"), expectedPath)
  const expected = await format(readFileSync(expectedPath, "utf8"), expectedPath)
  if (actual === expected) {
    console.log(`✓ ${name}`)
  } else {
    failed++
    console.error(`✗ ${name}\n--- expected\n${expected}\n--- actual\n${actual}`)
  }
}
process.exit(failed ? 1 : 0)
