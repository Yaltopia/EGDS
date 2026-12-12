# Security policy

## Supported versions

Until version 1.0, only the latest published minor version of each `@egds/*` package receives security fixes. After 1.0, the latest two minor versions will be supported.

## Reporting a vulnerability

**Do not open a public issue.** Report privately through GitHub:
<https://github.com/Yaltopia/EGDS/security/advisories/new>

Please include the affected package and version, a description of the impact, and steps to reproduce. Do not include real citizen data.

| Step                                     | Target time     |
| ---------------------------------------- | --------------- |
| Acknowledge your report                  | 3 working days  |
| Initial assessment                       | 10 working days |
| Fix released for high or critical issues | 30 days         |

We will credit you in the advisory unless you ask us not to. We support coordinated disclosure, and we ask that you give us 90 days before you publish details.

## Scope

In scope: the code in `packages/*` and the build and release pipeline, including XSS risks in components, supply-chain integrity and npm provenance.

Out of scope: the government services that use EGDS. Report problems with those to the agency that runs the service.

## Supply chain

- Releases are published from CI with [npm provenance](https://docs.npmjs.com/generating-provenance-statements).
- Dependencies are checked by Dependabot, GitHub dependency review, a licence allowlist and CodeQL. The project is monitored by OpenSSF Scorecard.
