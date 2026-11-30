# Releasing `@designil/labdsnov` and `@designil/labdsnov-tokens`

Versions are managed with [Changesets](https://changesets.dev), and **CI publishes**. `.github/workflows/release.yml` is the only workflow that can publish, through npm [Trusted Publishing](https://docs.npmjs.com/trusted-publishers): no npm token is stored in GitHub, and every version carries a provenance statement. Nobody runs `npm publish` by hand.

## Two packages

| Package                     | Folder            | What it is                                                                                   |
| --------------------------- | ----------------- | -------------------------------------------------------------------------------------------- |
| `@designil/labdsnov-tokens` | `packages/tokens` | every token as plain CSS custom properties, for any stack                                    |
| `@designil/labdsnov`        | `packages/ui`     | the React components; depends on the tokens package and bundles the tokens into `styles.css` |

They're versioned separately. A changeset names the package(s) it changes. A token change that the components need lists both. When the tokens package gets a new version, Changesets bumps `@designil/labdsnov`'s dependency on it too. Stable releases are tagged `vX.Y.Z` for `@designil/labdsnov` (as before) and `@designil/labdsnov-tokens@X.Y.Z` for the tokens.

## Two release lines

| Line   | Branch    | npm dist-tag | Version         | For                                                             |
| ------ | --------- | ------------ | --------------- | --------------------------------------------------------------- |
| beta   | `develop` | `beta`       | `1.1.0-beta.42` | trying changes in the `labdsnovweek1` app before they're stable |
| stable | `main`    | `latest`     | `1.1.0`         | every app (`"@designil/labdsnov": "^1.1.0"`)                    |

`N` in `x.y.z-beta.N` is the CI run number. `x.y.z` is the version the pending changesets would release, so a beta always sorts before the stable release it leads to.

## Flow

1. **Feature PR into `develop`**, with a changeset (see below). CI runs the checks on the PR.
2. **Merge.** `release.yml` runs the checks again and publishes `x.y.z-beta.N` under `beta`. Nothing is committed back.
3. **Try it** in `labdsnovweek1`: `pnpm add @designil/labdsnov@beta`.
4. **PR `develop` → `main`** when the betas are good. After it's merged, the bot opens or updates the **"chore: version packages"** PR. That PR consumes the changesets, bumps `packages/ui/package.json` and writes `packages/ui/CHANGELOG.md`.
5. **Review the changelog** in that PR (it's what every app will read) and merge it. `release.yml` then:
   - publishes `x.y.z` under `latest`
   - tags `vX.Y.Z`
   - creates the GitHub Release
   - merges `main` back into `develop` (or opens a PR if that conflicts), so the next beta is calculated from the new stable version

**Hotfix:** a PR straight into `main` with a changeset. The Version Packages PR appears, you merge it, the stable release goes out, and `main` is synced back to `develop`.

The bot's PR is opened with `GITHUB_TOKEN`, so GitHub doesn't run CI on it. That's fine: `release.yml` always runs the full checks on the merge commit before it publishes.

## Add a changeset

Every PR that changes what ships in `packages/ui` adds one:

```bash
pnpm changeset
```

Pick the package(s) the change touches (`@designil/labdsnov`, `@designil/labdsnov-tokens` or both), the bump, and write one line on what changed for the people using the library. Commit the `.changeset/*.md` file with the change. The Storybook app is private and never versioned.

### Which bump (semver for a design system)

| Bump      | When                                                                                                                                                             |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **major** | a removed or renamed export, component, prop, variant, size or token; a token whose meaning changes; a changed default that breaks existing screens              |
| **minor** | a new component, variant, size, prop or token; a deprecation; a colour or spacing change that keeps the token's meaning (it must still pass `pnpm tokens:check`) |
| **patch** | bug fixes; docs, `.md` and `.dsds.yaml` changes; internal refactors with no visible change                                                                       |

**Deprecate before you remove.**

1. Mark the old prop value or component deprecated in its `<Name>.dsds.yaml` with `status: {status: deprecated, deprecationNotice: "…", replacedBy: [{to: …}]}`, and say so in its `.md`. Ship that as a **minor**.
2. Keep it for at least one minor release.
3. Remove it in the next **major**.

## One-time setup

0. **A new package's first publish is by hand.** npm Trusted Publishing can only be set on a package that already exists, so the first version of a new package (this was done for `@designil/labdsnov-tokens`) is published once from a laptop, then handed to CI:

   ```bash
   cd packages/tokens
   npm version 0.0.0-setup --no-git-tag-version   # don't commit this
   npm publish --tag setup --access public        # asks for your npm 2FA
   git checkout package.json
   ```

   Use `0.0.0-setup` and the `setup` tag, not `stage`: npm now uses "stage" for staged publishing and refuses `0.0.0-stage` with E403. Then add the Trusted Publisher below for that package too, and set its publishing access to "Require two-factor authentication and disallow tokens". `@designil/labdsnov` started the same way (`0.0.0-stage`).

1. **npm Trusted Publisher:** on npmjs.com, open each package (`@designil/labdsnov`, `@designil/labdsnov-tokens`) → Settings → Trusted Publisher → GitHub Actions, and enter:
   - organization/user `dxnat`
   - repository `labdsnov`
   - workflow filename `release.yml`
   - Environment name: leave it blank
   - tick "Allow npm publish". Without it only `npm stage publish` is allowed, and CI's `npm publish` is refused.

   When a beta and a stable release have gone out this way, set the package's publishing access to "Require two-factor authentication and disallow tokens".

2. **`develop` branch:** create it from `main` and push it.
3. **Actions permissions:** in GitHub, Settings → Actions → General → Workflow permissions, tick "Allow GitHub Actions to create and approve pull requests". The bot needs this to open the Version Packages PR.
4. **Branch protection** for `main` and `develop`: require a pull request and the "Check components" and "Storybook tests" status checks.
5. **Storybook on GitHub Pages:** Settings → Pages → Source: "GitHub Actions". `storybook-pages.yml` then publishes `main` to https://dxnat.github.io/labdsnov/.
6. **Claude review:** run `/install-github-app` in Claude Code. It installs the Claude GitHub App and adds the `CLAUDE_CODE_OAUTH_TOKEN` secret that `claude-review.yml` needs. Until then that job skips itself.

## Install

```bash
pnpm add @designil/labdsnov          # stable (latest)
pnpm add @designil/labdsnov@beta     # newest beta
```

Check the dist-tags:

```bash
npm view @designil/labdsnov dist-tags
```

## When something goes wrong

- **`latest` points at the wrong version:** move it back. This needs an npm owner's login.

  ```bash
  npm dist-tag add @designil/labdsnov@1.0.0 latest
  ```

- **A bad version went out:** don't unpublish. Release a fixed patch, then deprecate the bad one so installs warn:

  ```bash
  npm deprecate @designil/labdsnov@1.1.0 "Broken Select styles, use 1.1.1"
  ```

- **The publish step failed after the Version Packages PR merged:** re-run the failed `release.yml` job. The release script skips versions that are already on npm, so a re-run never publishes twice.
- **A beta was skipped:** the beta job only publishes when `.changeset/` has pending changesets. Add one.
