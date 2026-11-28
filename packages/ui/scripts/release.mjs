// Publishes the stable release of @designil/labdsnov. Run by the "stable" job
// of .github/workflows/release.yml (`pnpm release`) after the "Version Packages"
// PR is merged into main. Not for running by hand.
//
// 1. Read the version from packages/ui/package.json.
// 2. Already on npm? Nothing to release: exit 0. (Every push to main without
//    pending changesets reaches this script, so it must be idempotent.)
// 3. A prerelease (x.y.z-beta.N) on main is a mistake: fail rather than move
//    `latest`.
// 4. Build, check:dist, `npm publish --provenance` from packages/ui (tag latest,
//    authenticated by npm Trusted Publishing).
// 5. Tag vX.Y.Z, push the tag, create the GitHub Release from CHANGELOG.md.
//
// DRY_RUN=1 prints what would happen and changes nothing.
// Writes `published` (true/false) and `version` to $GITHUB_OUTPUT.
import { execFileSync } from "node:child_process"
import {
  appendFileSync,
  existsSync,
  readFileSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const pkgDir = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const repoRoot = resolve(pkgDir, "../..")
const { name, version } = JSON.parse(
  readFileSync(join(pkgDir, "package.json"), "utf8")
)
const dryRun = process.env.DRY_RUN === "1"
const tag = `v${version}`

const run = (cmd, args, opts = {}) => {
  console.log(`$ ${cmd} ${args.join(" ")}`)
  if (dryRun && !opts.readOnly) return ""
  return execFileSync(cmd, args, {
    cwd: opts.cwd ?? repoRoot,
    stdio: opts.capture ? ["ignore", "pipe", "pipe"] : "inherit",
    encoding: "utf8",
  })
}

const output = (key, value) => {
  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`)
  }
}

function isOnNpm() {
  try {
    const out = run("npm", ["view", `${name}@${version}`, "version"], {
      capture: true,
      readOnly: true,
    })
    return out.trim() === version
  } catch {
    return false // E404: the package or the version doesn't exist yet
  }
}

// The section of CHANGELOG.md for this version: from "## x.y.z" to the next "## ".
function releaseNotes() {
  const file = join(pkgDir, "CHANGELOG.md")
  if (!existsSync(file)) return `Release ${tag}`
  const lines = readFileSync(file, "utf8").split("\n")
  const start = lines.findIndex((l) => l.trim() === `## ${version}`)
  if (start === -1) return `Release ${tag}`
  const rest = lines.slice(start + 1)
  const end = rest.findIndex((l) => l.startsWith("## "))
  return (end === -1 ? rest : rest.slice(0, end)).join("\n").trim()
}

output("version", version)

if (isOnNpm()) {
  console.log(`${name}@${version} is already on npm: nothing to release.`)
  output("published", "false")
  process.exit(0)
}

if (version.includes("-")) {
  console.error(
    `::error::${version} is a prerelease. Stable releases from main must be x.y.z; betas are published from develop.`
  )
  process.exit(1)
}

console.log(`Releasing ${name}@${version}${dryRun ? " (dry run)" : ""}`)

run("pnpm", ["build"])
run("pnpm", ["check:dist"])
run(
  "npm",
  ["publish", "--provenance", "--access", "public", "--tag", "latest"],
  {
    cwd: pkgDir,
  }
)

run("git", ["tag", "-a", tag, "-m", `${name}@${version}`])
run("git", ["push", "origin", tag])

const notesFile = join(tmpdir(), `labdsnov-${version}-notes.md`)
writeFileSync(notesFile, releaseNotes() + "\n")
run("gh", [
  "release",
  "create",
  tag,
  "--title",
  `${name}@${version}`,
  "--notes-file",
  notesFile,
  "--verify-tag",
])

output("published", dryRun ? "false" : "true")
console.log(`Released ${name}@${version}`)
