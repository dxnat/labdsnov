// Checks the built package (run after `pnpm build`). See "Checking a build" in AGENTS.md.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
const errors = [];

// 1. "use client" must be on exactly these components' outputs.
const EXPECTED_CLIENT = [
  "Badge",
  "Breadcrumb",
  "ButtonGroup",
  "Calendar",
  "Chart",
  "Combobox",
  "DatePicker",
  "Dialog",
  "Drawer",
  "Field",
  "InputOTP",
  "Label",
  "TextLink",
  "Toaster",
  "ToggleGroup",
];

const componentsDir = join(dist, "components");
if (!existsSync(componentsDir)) {
  console.error("dist/components not found. Run `pnpm build` first.");
  process.exit(1);
}

const client = new Set();
for (const name of readdirSync(componentsDir)) {
  const dir = join(componentsDir, name);
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".js"))) {
    if (readFileSync(join(dir, file), "utf8").startsWith('"use client"')) client.add(name);
  }
}
const missing = EXPECTED_CLIENT.filter((n) => !client.has(n));
const extra = [...client].filter((n) => !EXPECTED_CLIENT.includes(n));
if (missing.length) errors.push(`"use client" missing from: ${missing.join(", ")}`);
if (extra.length)
  errors.push(
    `"use client" unexpectedly on: ${extra.join(", ")} (if intended, add it here and in AGENTS.md)`,
  );

// 2. styles.css: layer order and no plain utility classes.
const css = readFileSync(join(dist, "styles.css"), "utf8");
const order = [];
for (const m of css.matchAll(/@layer\s+([a-z,\s]+?)\s*[;{]/g)) {
  for (const n of m[1].split(",").map((s) => s.trim())) if (!order.includes(n)) order.push(n);
}
const EXPECTED_ORDER = ["properties", "theme", "base", "components", "utilities"];
if (order.join() !== EXPECTED_ORDER.join())
  errors.push(`styles.css layer order is ${order.join(" < ")}, expected ${EXPECTED_ORDER.join(" < ")}`);
if (/\.flex\{/.test(css)) errors.push("styles.css contains plain utility classes (found `.flex{`)");

if (errors.length) {
  for (const e of errors) console.error(`✗ ${e}`);
  process.exit(1);
}
console.log(`✓ "use client" on ${client.size} components; styles.css layers ${order.join(" < ")}`);
