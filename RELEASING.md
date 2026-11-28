# Releasing `@designil/labdsnov`

Versions are managed with [Changesets](https://changesets.dev). The stable line starts from **1.0.0**, already on npm under the `latest` dist-tag. CI never publishes. Publishing is done by hand.

## Add a changeset

Every pull request that changes what ships in `packages/ui` adds a changeset:

```bash
pnpm changeset
```

Pick `@designil/labdsnov`, the bump (patch, minor or major; a renamed or removed export, prop or variant is major), and write one line on what changed. Commit the generated `.changeset/*.md` file with the change. The Storybook app is private and is never versioned.

## Beta snapshots from `develop`

`.github/workflows/ci.yml` runs the usual checks on pull requests and pushes to `main` and `develop`. On a push to `develop`, once those checks pass, the **Beta snapshot** job:

1. checks out the pushed commit (without push credentials)
2. skips the rest when `.changeset/` has no pending changesets
3. sets `snapshot.useCalculatedVersion: true` and `snapshot.prereleaseTemplate: "{tag}.<GITHUB_RUN_NUMBER>"` in `.changeset/config.json`, only in that checkout
4. runs `npx changeset version --snapshot beta`
5. fails unless the version is `x.y.z-beta.N`, where `x.y.z` is the version the pending changesets would release and `N` is the run number (e.g. `1.1.0-beta.42`)
6. builds, runs `check:dist`, packs, and uploads the `.tgz` as the artifact `labdsnov-<version>`

None of these edits are committed: the snapshot config, the bumped `package.json`, the consumed changesets and the `CHANGELOG.md` entry exist only in the CI checkout.

## Publish a beta by hand

Download the artifact from the run (Actions → the run → Artifacts), or with the GitHub CLI:

```bash
gh run download <run-id> --repo dxnat/labdsnov --name labdsnov-1.1.0-beta.42 --dir beta
```

Look at what's inside before publishing:

```bash
tar -tzf beta/designil-labdsnov-1.1.0-beta.42.tgz
```

Publish it under the `beta` dist-tag. Always pass `--tag beta`: without it, npm would move `latest` to the prerelease (recent npm versions refuse to publish a prerelease without `--tag`).

```bash
npm publish beta/designil-labdsnov-1.1.0-beta.42.tgz --tag beta
```

`publishConfig.access` is `public` in the packed `package.json`, so `--access public` isn't needed.

## Install a beta

```bash
npm install @designil/labdsnov@beta
```

```bash
pnpm add @designil/labdsnov@beta
```

## Check that `latest` still points to stable

```bash
npm view @designil/labdsnov dist-tags
```

`latest` should still be the stable version (e.g. `1.0.0`) and `beta` the one just published. If `latest` moved to a beta by mistake, point it back:

```bash
npm dist-tag add @designil/labdsnov@1.0.0 latest
```

## Stable releases

TODO: decide the stable flow from `main` (for example `pnpm changeset version` on a release branch, merge, then `pnpm build` and `npm publish` from `packages/ui`).
