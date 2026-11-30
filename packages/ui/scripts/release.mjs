// Publishes the stable releases of every public package in packages/*. Run by
// the "stable" job of .github/workflows/release.yml (`pnpm release`) after the
// "Version Packages" PR is merged into main. Not for running by hand.
//
// For each package, in dependency order (tokens before ui):
// 1. Read its version. Already on npm? Skip it. (Every push to main without
//    pending changesets reaches this script, so it must be idempotent.)
// 2. A prerelease (x.y.z-beta.N) on main is a mistake: fail rather than move
//    `latest`.
// 3. Build, `pnpm pack` (which turns `workspace:^` into a real version range),
//    `npm publish <tarball> --provenance --tag latest` (authenticated by npm
//    Trusted Publishing).
// 4. Tag it, push the tag and create the GitHub Release from its CHANGELOG.md.
//    @designil/labdsnov keeps its `vX.Y.Z` tags; other packages are tagged
//    `<name>@X.Y.Z`.
//
// DRY_RUN=1 prints what would happen and changes nothing.
// Writes `published` (true/false) and `released` (e.g.
// "@designil/labdsnov@1.2.0 @designil/labdsnov-tokens@1.0.0") to $GITHUB_OUTPUT.
import { execFileSync } from "node:child_process"
import {
  appendFileSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../../..")
// Dependency order: a package is published after the packages it depends on.
const PACKAGES = ["packages/tokens", "packages/ui"]
const MAIN_PACKAGE = "@designil/labdsnov"
const dryRun = process.env.DRY_RUN === "1"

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

function isOnNpm(name, version) {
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
function releaseNotes(pkgDir, version, tag) {
  const file = join(pkgDir, "CHANGELOG.md")
  if (!existsSync(file)) return `Release ${tag}`
  const lines = readFileSync(file, "utf8").split("\n")
  const start = lines.findIndex((l) => l.trim() === `## ${version}`)
  if (start === -1) return `Release ${tag}`
  const rest = lines.slice(start + 1)
  const end = rest.findIndex((l) => l.startsWith("## "))
  return (end === -1 ? rest : rest.slice(0, end)).join("\n").trim()
}

const pending = []
for (const dir of PACKAGES) {
  const pkgDir = join(repoRoot, dir)
  const pkg = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"))
  if (pkg.private) continue
  if (isOnNpm(pkg.name, pkg.version)) {
    console.log(`${pkg.name}@${pkg.version} is already on npm.`)
    continue
  }
  if (pkg.version.includes("-")) {
    console.error(
      `::error::${pkg.name}@${pkg.version} is a prerelease. Stable releases from main must be x.y.z; betas are published from develop.`
    )
    process.exit(1)
  }
  pending.push({ pkgDir, name: pkg.name, version: pkg.version })
}

if (pending.length === 0) {
  console.log("Every package's version is already on npm: nothing to release.")
  output("published", "false")
  process.exit(0)
}

const packDir = mkdtempSync(join(tmpdir(), "labdsnov-pack-"))
for (const { pkgDir, name, version } of pending) {
  const tag = name === MAIN_PACKAGE ? `v${version}` : `${name}@${version}`
  console.log(`Releasing ${name}@${version}${dryRun ? " (dry run)" : ""}`)

  run("pnpm", ["--filter", name, "build"])
  if (name === MAIN_PACKAGE) run("pnpm", ["check:dist"])

  const before = new Set(dryRun ? [] : readdirSync(packDir))
  run("pnpm", ["pack", "--pack-destination", packDir], { cwd: pkgDir })
  const tarball = dryRun
    ? `${packDir}/<tarball>`
    : join(packDir, readdirSync(packDir).find((f) => !before.has(f)))
  run("npm", [
    "publish",
    tarball,
    "--provenance",
    "--access",
    "public",
    "--tag",
    "latest",
  ])

  run("git", ["tag", "-a", tag, "-m", `${name}@${version}`])
  run("git", ["push", "origin", tag])

  const notesFile = join(tmpdir(), `${tag.replace(/[@/]/g, "_")}-notes.md`)
  writeFileSync(notesFile, releaseNotes(pkgDir, version, tag) + "\n")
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
}

const released = pending.map((p) => `${p.name}@${p.version}`).join(" ")
output("published", dryRun ? "false" : "true")
output("released", released)
console.log(`Released ${released}`)
