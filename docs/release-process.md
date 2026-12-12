# Release process

1. PRs that change packages include a changeset (`pnpm changeset`).
2. When they merge to `main`, the **Release** workflow opens or updates a "version packages" PR. That PR updates versions and CHANGELOGs.
3. A maintainer reviews and merges it. The workflow then publishes to npm **with provenance**, using the `NPM_TOKEN` repository secret.
4. Before 1.0, minor versions may contain breaking changes, but they must be documented in the changeset and have an accepted RFC.
