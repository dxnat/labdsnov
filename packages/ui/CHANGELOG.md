# @designil/labdsnov

## 1.1.0

### Minor Changes

- 4a6ea87: Add a primitive colour layer: `--palette-*` CSS variables (e.g. `--palette-orange-700`, `--palette-olive-950`) that the semantic tokens now point at. Every semantic and component token resolves to the same colour as before.

### Patch Changes

- c5eed08: Ship a DSDS context layer with the package: `src/index.dsds.yaml` and a `<Name>.dsds.yaml` per component, structured usage rules (level, evidence, checks, alternatives, traits) for agents and tools. Fix FundCard.md, which said the image renders through Next.js (it's a plain `<img>`).
- c5eed08: CSS module classes are now scoped as `labdsnov_<name>_<hash>` instead of `dsadv_<name>_<hash>`, and the package description no longer names the old DSADV app. Class names were always hashed, so no app should depend on them; style components through `className` or tokens as before.
