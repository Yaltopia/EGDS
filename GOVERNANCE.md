# Governance

The Ethiopian Government Design System (EGDS) is an open-source, community-led project initiated by Yaltopia. It is **not** an official product of the Federal Democratic Republic of Ethiopia or any of its agencies. The project may seek endorsement or stewardship from a public body, such as the Ministry of Innovation and Technology. If that happens, this document will be amended through the process in [Changing this document](#changing-this-document).

## Principles

- **Open by default.** Decisions, roadmaps and discussions happen in public: GitHub issues, discussions and RFCs.
- **User needs first.** Changes are justified by the needs of people using Ethiopian public services.
- **Accessible and multilingual.** Accessibility and language support are requirements, not features.
- **Vendor-neutral.** No company, including the founding organisation, gets special rights over the project's direction beyond those given by the roles below.

## Roles

| Role                        | Who                                                                                                    | Responsibilities                                                                                          |
| --------------------------- | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| **Sponsor**                 | Yaltopia Tech                                                                                          | Main contributor and sponsor. Funds the core team, hosts the infrastructure and keeps the project running |
| **Maintainers**             | Listed in [MAINTAINERS.md](MAINTAINERS.md)                                                             | Triage issues, review and merge pull requests, publish releases, enforce the rules                        |
| **Language reviewers**      | Native speakers, at least one per working language                                                     | Approve every change to strings in their language                                                         |
| **Accessibility reviewers** | People with lived experience of disability, and specialists                                            | Approve changes to components and templates                                                               |
| **Steering Group**          | Up to 9 people: maintainers, disability organisations, universities, the sponsor and community members | Sets the roadmap each quarter, resolves disputes, hears conduct appeals, decides licensing and governance |
| **Contributors**            | Anyone                                                                                                 | Propose and make changes under [CONTRIBUTING.md](CONTRIBUTING.md)                                         |

**The sponsor holds no more than one third of the Steering Group seats**, so no single organisation controls the project.

### Becoming a maintainer

A contributor can be nominated by any maintainer after **sustained, high-quality contribution**. As a guide, that means about 10 merged non-trivial PRs or equivalent review, design or research work over at least 3 months. Existing maintainers decide by consensus.

The project aims for maintainers from **at least two different organisations**, and for representation of accessibility expertise and multiple Ethiopian languages.

### Stepping down and inactivity

Maintainers may step down at any time and become _emeritus_. A maintainer who has had no project activity for 6 months is asked whether they want to stay. If they don't reply within 30 days, they become emeritus.

## Decision making

1. **Everyday changes:** two maintainer approvals, by lazy consensus. See [CONTRIBUTING.md Rule 10](CONTRIBUTING.md#rule-10-review-and-merge).
2. **New components, breaking changes, new dependencies:** a public RFC open for at least **14 days**, followed by maintainer consensus.
3. **Roadmap, licences, governance:** a Steering Group vote with a **two-thirds majority**, recorded in the repository.
4. If maintainer consensus fails, the Steering Group decides.

Decisions are recorded in the relevant issue or PR. Architecture decisions go in [`docs/adr/`](docs/adr/).

## Licensing and intellectual property

- Code: MIT. Docs and design assets: CC BY 4.0. There is no CLA. Contributors certify the DCO and keep their copyright.
- The licences can only be changed by a two-thirds Steering Group vote. Contributions already made remain available under the licence they were made under.
- The project name and any logo are used only to identify this project. They must not be used to imply official government status.

## Code of Conduct Committee

Code of Conduct reports are handled by a committee of at least two Steering Group members. Committee members must recuse themselves from reports that involve them.

**How to report:** Use GitHub's private vulnerability-reporting form at <https://github.com/Yaltopia/EGDS/security/advisories/new>, choose the title prefix `[CoC]`, or contact any Steering Group member listed in [MAINTAINERS.md](MAINTAINERS.md) directly. A dedicated conduct email address will be published here once it has been set up. Reports are confidential.

Enforcement follows the [Contributor Covenant 2.1 enforcement guidelines](CODE_OF_CONDUCT.md#enforcement-guidelines). Appeals go to the Steering Group members who are not on the committee.

## Changing this document

Changes to this document, CONTRIBUTING.md, the Code of Conduct or the licences need an RFC and a two-thirds Steering Group vote.
