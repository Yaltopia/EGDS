# 1. Dual licensing: MIT for code, CC BY 4.0 for documentation; DCO instead of CLA

- Status: Accepted
- Date: 2026-12-12

## Context

Government agencies and the vendors they hire must be able to use, modify and embed EGDS without legal review overhead. Comparable systems use permissive licences: GOV.UK Frontend (MIT) and USWDS (public domain/CC0).

## Decision

- Code is MIT. Documentation and design assets are CC BY 4.0. Full texts are in `/LICENSES`, and source files carry SPDX headers.
- Contributors certify the **Developer Certificate of Origin**, which is enforced in CI. We do not use a Contributor Licence Agreement. That avoids an extra barrier for contributors and leaves copyright with them (inbound = outbound).
- Dependencies must be permissively licensed, which is enforced in CI.

## Consequences

- Anyone, including commercial vendors, may use EGDS without obligations beyond attribution.
- Relicensing would require consent from contributors. That is an intended safeguard against the project being closed.
