# Vendored DSDS schema

`dsds-0.23.2.schema.json` is `schema/dsds.bundled.schema.json` from the
[Design System Doc Spec](https://github.com/somerandomdude/design-system-documentation-schema)
(DSDS) 0.23.2, commit `96c46bf`, copied unchanged so `pnpm dsds:check`
(`../dsds.mjs`) can validate the context layer offline. It's under the
Apache License 2.0 (`LICENSE` in this folder).

To move to a newer DSDS version, copy that version's bundled schema here,
rename it, update the path in `../dsds.mjs` and `schemaVersion` in
`src/index.dsds.yaml`, then run `pnpm dsds:check`.
