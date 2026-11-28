// Checks the DSDS context layer: src/index.dsds.yaml plus every
// src/components/<Name>/<Name>.dsds.yaml it refs.
//
//   node scripts/dsds.mjs        (pnpm dsds:check)
//
// 1. Schema: the base document, with every entry file composed into it, must
//    validate against the bundled DSDS 0.23.2 JSON Schema
//    (scripts/dsds/dsds-0.23.2.schema.json, Apache-2.0, see scripts/dsds/README.md).
// 2. Graph rules from DSDS's own catalog that need the whole document:
//    unique ids (DSDS-04), every `to` and `dsds:` link resolves (DSDS-05/08),
//    combo targets exist (DSDS-09), relative files exist (DSDS-11),
//    `automated` rules point at a check (DSDS-03), `must`/`must-not` rules say
//    how they're checked (DSDS-14), every component has a when-to-use
//    section (DSDS-15).
// 3. Drift against this repo:
//    - every component folder has a <Name>.dsds.yaml, and index refs each one
//    - a `./X.stories.tsx#Story` check names a story the file exports
//    - an enum trait whose id has a `const <id>Class = { … }` lookup in the
//      component's source lists exactly that lookup's keys, so adding or
//      removing a variant or size without updating the context layer fails.
//      A lookup on a sub-part maps to a part-prefixed trait id:
//      `itemVariantClass` → trait `itemVariant` (DropdownMenuItem's `variant`).
//
// Exit 1 on any error.
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { dirname, join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"

import Ajv2020 from "ajv/dist/2020.js"
import { parse } from "yaml"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const src = join(root, "src")
const basePath = join(src, "index.dsds.yaml")
const errors = []
const fail = (file, msg) => errors.push(`${relative(root, file)}: ${msg}`)

const load = (file) => {
  try {
    return parse(readFileSync(file, "utf8"))
  } catch (e) {
    fail(file, `YAML: ${e.message.split("\n")[0]}`)
    return {}
  }
}

// ---- load ------------------------------------------------------------------
const base = load(basePath)
const entryFiles = new Map() // entry id -> file it came from
const entries = []

for (const entry of base.entries ?? []) {
  entries.push(entry)
  entryFiles.set(entry.id, basePath)
}
const fileRefs = (base.refs ?? []).filter((r) => r.rel === "file")
for (const ref of fileRefs) {
  const file = resolve(src, ref.href)
  if (!existsSync(file)) {
    fail(basePath, `ref ${ref.href} points at a file that doesn't exist`)
    continue
  }
  const entry = load(file)
  if (entryFiles.has(entry.id)) {
    fail(
      file,
      `entry id "${entry.id}" is already used in ${relative(root, entryFiles.get(entry.id))}`
    )
  }
  entries.push(entry)
  entryFiles.set(entry.id, file)
}

// Every component folder has a context file, and index refs it.
const componentsDir = join(src, "components")
const referenced = new Set(fileRefs.map((r) => resolve(src, r.href)))
for (const name of readdirSync(componentsDir)) {
  const file = join(componentsDir, name, `${name}.dsds.yaml`)
  if (!existsSync(file))
    fail(file, `missing: every component needs a context file`)
  else if (!referenced.has(file))
    fail(basePath, `no rel: file ref to components/${name}/${name}.dsds.yaml`)
}

// ---- 1. schema -------------------------------------------------------------
const schema = JSON.parse(
  readFileSync(join(root, "scripts/dsds/dsds-0.23.2.schema.json"), "utf8")
)
const ajv = new Ajv2020({
  allErrors: true,
  strict: false,
  validateFormats: false,
})
const validate = ajv.compile(schema)
const composed = { ...base, entries }
if (!validate(composed)) {
  // Errors carry a pointer into `entries`; map it back to the entry's file.
  const seen = new Set()
  for (const e of validate.errors) {
    const m = e.instancePath.match(/^\/entries\/(\d+)(.*)$/)
    const file = m ? (entryFiles.get(entries[+m[1]]?.id) ?? basePath) : basePath
    const where = m ? m[2] || "/" : e.instancePath || "/"
    const line = `schema ${where} ${e.message}${e.params?.allowedValues ? ` (${e.params.allowedValues.join(", ")})` : ""}${e.params?.additionalProperty ? ` (${e.params.additionalProperty})` : ""}`
    const key = `${file}|${line}`
    if (seen.has(key)) continue
    seen.add(key)
    fail(file, line)
  }
}

// ---- 2. graph --------------------------------------------------------------
// Addressable things: entry ids, shared ids, item ids inside them, trait ids
// and trait.value ids.
const targets = new Set()
const addItems = (owner, sections = []) => {
  for (const section of sections) {
    for (const item of section.items ?? [])
      if (item.id) targets.add(`${owner}#${item.id}`)
  }
}
for (const entry of entries) {
  targets.add(entry.id)
  addItems(entry.id, entry.sections)
  for (const trait of entry.traits ?? []) {
    targets.add(`${entry.id}#${trait.id}`)
    for (const value of trait.values ?? [])
      targets.add(`${entry.id}#${trait.id}.${value.id}`)
  }
}
for (const shared of base.shared ?? []) {
  if (targets.has(shared.id))
    fail(basePath, `shared id "${shared.id}" collides with an entry id`)
  targets.add(shared.id)
  addItems(shared.id, shared.sections)
}

// Walk every object; check `to`, `href` (relative), and dsds: links in strings.
function walk(node, file, visit, path = "") {
  if (Array.isArray(node))
    node.forEach((n, i) => walk(n, file, visit, `${path}/${i}`))
  else if (node && typeof node === "object") {
    visit(node, path)
    for (const [k, v] of Object.entries(node))
      walk(v, file, visit, `${path}/${k}`)
  } else if (typeof node === "string") {
    for (const m of node.matchAll(
      /(?:<dsds:([^>\s]+)>|\]\(dsds:([^)\s]+)\))/g
    )) {
      const to = m[1] ?? m[2]
      if (!targets.has(to))
        fail(file, `${path}: link dsds:${to} points at nothing`)
    }
  }
}

const storyExports = new Map()
const exportsOf = (file) => {
  if (!storyExports.has(file)) {
    const text = readFileSync(file, "utf8")
    storyExports.set(
      file,
      new Set([...text.matchAll(/^export const (\w+)/gm)].map((m) => m[1]))
    )
  }
  return storyExports.get(file)
}

function checkHref(href, file, path) {
  if (typeof href !== "string" || !href.startsWith(".")) return
  const [rel, fragment] = href.split("#")
  const target = resolve(dirname(file), rel)
  if (!existsSync(target)) return fail(file, `${path}: ${href} doesn't exist`)
  if (
    fragment &&
    /\.stories\.tsx$/.test(rel) &&
    !exportsOf(target).has(fragment)
  ) {
    fail(file, `${path}: ${rel} has no story "${fragment}"`)
  }
}

const docs = [
  [basePath, { entries: base.entries, shared: base.shared, refs: base.refs }],
  ...entries
    .filter((e) => entryFiles.get(e.id) !== basePath)
    .map((e) => [entryFiles.get(e.id), e]),
]
for (const [file, doc] of docs) {
  walk(doc, file, (obj, path) => {
    if (typeof obj.to === "string" && !targets.has(obj.to))
      fail(file, `${path}: to "${obj.to}" points at nothing`)
    if (obj.rel !== "file") checkHref(obj.href, file, path)
    if (typeof obj.file === "string") checkHref(obj.file, file, path)
    for (const t of ["checks", "evidence"]) {
      for (const ref of obj[t] ?? [])
        if (typeof ref === "string") checkHref(ref, file, `${path}/${t}`)
    }
    // A guideline item.
    if (
      "level" in obj &&
      ("statement" in obj || "refs" in obj) &&
      !("subject" in obj)
    ) {
      if (
        obj.checkedBy === "automated" &&
        !(obj.checks ?? []).some((c) => c.href)
      ) {
        fail(
          file,
          `${path}: checkedBy automated needs a checks href that runs it (DSDS-03)`
        )
      }
      if (
        (obj.level === "must" || obj.level === "must-not") &&
        !obj.checkedBy &&
        !(obj.refs ?? []).some((r) => r.rel === "same-as")
      ) {
        fail(file, `${path}: a ${obj.level} rule needs checkedBy (DSDS-14)`)
      }
    }
  })
}

// ---- per component ---------------------------------------------------------
for (const entry of entries.filter((e) => e.kind === "component")) {
  const file = entryFiles.get(entry.id)
  const traitIds = new Set()
  for (const trait of entry.traits ?? []) {
    if (trait.kind === "enum")
      for (const v of trait.values ?? []) traitIds.add(`${trait.id}.${v.id}`)
    else traitIds.add(trait.id)
  }
  // DSDS-15
  if (
    !(entry.sections ?? []).some(
      (s) => s.kind === "guidelines" && s.framing === "when-to-use"
    )
  ) {
    fail(
      file,
      `component "${entry.id}" has no guidelines section framed when-to-use (DSDS-15)`
    )
  }
  // DSDS-09
  for (const [i, combo] of (entry.combos ?? []).entries()) {
    for (const t of [combo.subject, ...(combo.items ?? [])]) {
      if (
        typeof t === "string" &&
        !t.startsWith("{") &&
        !traitIds.has(t) &&
        !targets.has(t)
      ) {
        fail(file, `/combos/${i}: "${t}" isn't a trait, trait value or entry`)
      }
    }
  }
  // Drift: enum traits vs the `const <id>Class = { … }` lookups in the source.
  for (const sf of entry.sourceFiles ?? []) {
    const source = resolve(dirname(file), sf.file)
    if (!existsSync(source)) continue
    const text = readFileSync(source, "utf8")
    for (const m of text.matchAll(
      /const (\w+)Class = \{([\s\S]*?)\}( as const)?/g
    )) {
      const keys = [...m[2].matchAll(/^\s*"?([\w-]+)"?\s*:/gm)].map((k) => k[1])
      const trait = (entry.traits ?? []).find(
        (t) => t.id === m[1] && t.kind === "enum"
      )
      if (!trait) {
        fail(
          file,
          `${sf.file} has ${m[1]}Class (${keys.join(", ")}) but no enum trait "${m[1]}"`
        )
        continue
      }
      const values = (trait.values ?? []).map((v) => v.id)
      const missing = keys.filter((k) => !values.includes(k))
      const extra = values.filter((v) => !keys.includes(v))
      if (missing.length || extra.length) {
        fail(
          file,
          `trait "${trait.id}" is out of sync with ${m[1]}Class in ${sf.file}${missing.length ? `; missing ${missing.join(", ")}` : ""}${extra.length ? `; not in code ${extra.join(", ")}` : ""}`
        )
      }
    }
  }
}

// ---- report ----------------------------------------------------------------
const components = entries.filter((e) => e.kind === "component").length
if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"))
  console.error(`\n${errors.length} problem(s) in the DSDS context layer`)
  process.exit(1)
}
console.log(
  `✓ DSDS context layer: ${components} components, ${targets.size} addressable ids, schema 0.23.2`
)
