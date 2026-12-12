# Roadmap

This is a living plan. Changes are proposed through issues and RFCs. Dates are targets, not commitments.

## Phase 0 — Foundations (now → Q1 2027)

- [x] Repository, licences (MIT + CC BY 4.0), DCO, Code of Conduct, governance
- [x] CI quality gates: lint, types, tests, WCAG contrast, axe-core, dependency-licence allowlist, CodeQL, Scorecard
- [x] `@egds/tokens`: colour, typography, spacing, breakpoints
- [x] `@egds/react`: Button, SkipLink, Alert
- [x] Website in six languages, with a component explorer (live preview, code, usage policy for every component)
- [ ] Recruit founding maintainers, language reviewers and accessibility reviewers, and form the Steering Group
- [ ] Set up the GitHub org: teams for CODEOWNERS, branch protection, private vulnerability reporting, Discussions
- [ ] Publish `0.1.0` to npm with provenance

## Phase 1 — Core form components (Q1–Q2 2027)

Most government services are forms. Each component needs an RFC.

- [ ] TextInput, Textarea, Select, Radios, Checkboxes, Fieldset
- [ ] ErrorSummary and inline error messages
- [ ] **DateInput with Ethiopian and Gregorian calendars**
- [ ] Phone number input (+251), with validation that is lenient about formatting
- [ ] Header, Footer, Breadcrumbs, Pagination, Tag, Table
- [ ] An i18n string catalogue: am, om, ti, so, aa, en
- [ ] Usability testing with citizens in at least 3 regions and in 2 scripts

## Phase 2 — Patterns and adoption (H2 2027)

- [ ] Service patterns: ask for a name (Ethiopian naming conventions), ask for an address (kebele/woreda/zone/region), check answers, confirmation page, Fayda national ID entry
- [ ] Framework-agnostic HTML/CSS distribution (no React required)
- [x] **Laravel, WordPress, Drupal and other server templates** use the HTML directly; no PHP port is needed ([RFC 0001](docs/rfcs/0001-php-port.md), withdrawn)
- [ ] Figma community library, mirroring the tokens
- [ ] Pilot with at least one public service, and publish a case study
- [ ] Independent accessibility audit

## Phase 3 — 1.0 and sustainability (2028)

- [ ] Stable API with a semver guarantee and a long-term support policy
- [ ] Seek institutional stewardship or endorsement, for example from the Ministry of Innovation and Technology
- [ ] Translation community programme and contributor mentorship
