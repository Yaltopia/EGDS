# Changesets

Every pull request that changes a published package must include a changeset:

```sh
pnpm changeset
```

Pick the affected packages and the semver bump, then describe the change for users.
Breaking changes (`major`) require an accepted RFC — see [docs/rfcs](../docs/rfcs/).
