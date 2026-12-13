# Release process

1. PRs that change packages include a changeset (`pnpm changeset`).
2. When they merge to `main`, the **Release** workflow opens or updates a "version packages" PR. That PR updates versions and CHANGELOGs.
3. A maintainer reviews and merges it. The workflow then publishes to npm **with provenance**, using the `NPM_TOKEN` repository secret.
4. Before 1.0, minor versions may contain breaking changes, but they must be documented in the changeset and have an accepted RFC.

## Versions

The `@egds/*` packages follow [Semantic Versioning](https://semver.org).

| Change                                                                            | Version                      |
| --------------------------------------------------------------------------------- | ---------------------------- |
| A bug fix that does not change the API, the markup or a token value's meaning     | `patch`                      |
| A new component, prop, variant, state or token                                    | `minor`                      |
| Removing or renaming a component, prop, class name, CSS custom property or token  | `major` (`minor` before 1.0) |
| Changing markup or behaviour that services may depend on, such as a heading level | `major` (`minor` before 1.0) |

A visual change that fixes an accessibility failure is a `patch`, even if it changes how a component looks. Say so in the changeset.

## Breaking changes

1. A breaking change needs an accepted RFC (CONTRIBUTING.md Rule 8).
2. The PR title uses `!`, for example `feat(react)!: rename Alert tone "warn" to "warning"`, and the commit has a `BREAKING CHANGE:` footer.
3. The changeset explains what breaks and gives a **migration note**: what to change, with a before and after example.
4. Breaking changes are batched, so services upgrade as rarely as possible.

## Deprecation

Nothing is removed without warning.

1. **Deprecate first.** Mark the old API with a `@deprecated` JSDoc tag that names the replacement. In development builds, a component may warn once in the console. Old token names stay as aliases of the new ones.
2. **Announce it** in the changeset and in the component's guidance page.
3. **Keep it working** for at least one `minor` release before 1.0, and until the next `major` release after 1.0. It is never removed sooner than 3 months after the release that deprecated it.
4. **Remove it** in a breaking release, following the steps above.

Security fixes may skip these steps if keeping the old API would leave people at risk. The advisory explains why.
