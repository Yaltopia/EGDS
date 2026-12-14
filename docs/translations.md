# Translations

EGDS serves all five federal working languages and English. The project needs **native speakers** more than anything else. You don't need to write code to help: one review of a page in your language is a real contribution.

## Status

| Code | Language            | Script        | Status                                                                                                             | How to help                                                                                                       |
| ---- | ------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| en   | English             | Latin         | Source text                                                                                                        | Plain-language edits are welcome                                                                                  |
| am   | Amharic, አማርኛ       | Ethiopic      | Site translated. Needs a review by a second native editor                                                          | [Amharic issues](https://github.com/Yaltopia/EGDS/issues?q=is%3Aopen+label%3Atranslation+Amharic)                 |
| om   | Afaan Oromoo        | Latin (Qubee) | Navigation, headings and component samples drafted. **Needs a native reviewer**                                    | [Afaan Oromoo issues](https://github.com/Yaltopia/EGDS/issues?q=is%3Aopen+label%3Atranslation+%22Afaan+Oromoo%22) |
| ti   | Tigrinya, ትግርኛ      | Ethiopic      | Navigation, headings and component samples drafted. **Needs a native reviewer**                                    | [Tigrinya issues](https://github.com/Yaltopia/EGDS/issues?q=is%3Aopen+label%3Atranslation+Tigrinya)               |
| so   | Somali, Af-Soomaali | Latin         | Navigation, headings and component samples drafted. **Needs a native reviewer**                                    | [Somali issues](https://github.com/Yaltopia/EGDS/issues?q=is%3Aopen+label%3Atranslation+Somali)                   |
| aa   | Afar, Qafaraf       | Latin         | Not started. Pages show English, marked `lang="en"`. **Translator wanted**                                         | [Afar issues](https://github.com/Yaltopia/EGDS/issues?q=is%3Aopen+label%3Atranslation+Afar)                       |
| ar   | Arabic, العربية     | Arabic (RTL)  | Component previews only: core samples and new components drafted, shown right to left. **Needs a native reviewer** | [Arabic issues](https://github.com/Yaltopia/EGDS/issues?q=is%3Aopen+label%3Atranslation+Arabic)                   |

Draft text must never be presented as final. A pull request that changes text in a language needs approval from a native-speaker language reviewer of that language ([CONTRIBUTING.md](../CONTRIBUTING.md), Rule 10.3).

## Where the text lives

| What                                                              | File                                                                                                                                               |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home page of each language                                        | `site/<code>/index.html`, for example `site/om/index.html`                                                                                         |
| Sample text in the component explorer previews                    | The `S` table in [`scripts/site/registry.mjs`](../scripts/site/registry.mjs), one block per language                                               |
| Sample text added with the newer components and states            | `MORE` in [`scripts/site/registry-states.mjs`](../scripts/site/registry-states.mjs). English and Amharic only so far                               |
| Sample text of the third batch of components                      | `EXTRA` in [`scripts/site/registry-extra.mjs`](../scripts/site/registry-extra.mjs). English and Amharic; the Amharic needs a native-speaker review |
| Nav, mega menus and footer words                                  | `L` in [`scripts/site/chrome.mjs`](../scripts/site/chrome.mjs)                                                                                     |
| Page labels such as "Changelog" and "Contribute"                  | `LABELS` in [`scripts/site/build-components.mjs`](../scripts/site/build-components.mjs)                                                            |
| Contributing, governance, security, code of conduct and this page | The Markdown files in the repository. These pages are English only for now                                                                         |
| React components                                                  | None. Every user-facing string is a prop, passed in by the service that uses the component                                                         |

After you change `registry.mjs` or a Markdown page, run `pnpm site:build` to regenerate the site pages. CI fails if you forget.

## How to contribute a translation

1. **Pick an issue** labelled [`translation`](https://github.com/Yaltopia/EGDS/issues?q=is%3Aopen+label%3Atranslation), or open one with the **Translation** issue form. Say which language you will review, so two people don't do the same work.
2. **Choose how to send it:**
   - **No Git needed:** write your corrections in the issue as "current text → better text". A maintainer turns them into a pull request and credits you.
   - **Pull request:** click **Edit this page on GitHub** on any page, or edit the files listed above, and sign off your commit (`git commit -s`).
3. **Get a second review.** Another fluent speaker approves the pull request. Fluency matters more than job title.

## Who reviews

- Every language has its own reviewers, listed under **Language reviewers** in [MAINTAINERS.md](../MAINTAINERS.md). Until a language has one, its text stays marked as a draft.
- The reviewer is a native or fluent speaker of that language, and is not the person who wrote the text.
- A pull request that changes several languages needs a review for each one. If you can, change one language per pull request, so each reviewer sees only their own.
- To become a language reviewer, review two or three pages in your language, then ask a maintainer to add you.

## Writing rules

- Write in plain, everyday language. Follow the wording a citizen would use, not the wording of a law.
- Keep the names of languages in their own script: ትግርኛ, not "Tigrinya", in a language switcher.
- Never machine-translate and merge. Machine output may be a starting point, but only if a fluent speaker has rewritten it.
- Use the same word for the same thing everywhere. Before you write a new term, look at how the site already says it in your language. To change an established term, open a **Translation** issue titled `Term: <English word>`, agree it with the other reviewers, then change it everywhere in one pull request.
- Don't translate names of products, code, prop names or class names (`Button`, `egds-alert`).
- Ethiopic text runs shorter than English, and Afaan Oromoo, Somali and Afar can run 30–40% longer. Check that buttons and headings still fit at 390 px wide.
- Mark any text in a different language from the page with `lang`, for example `<span lang="en">EGDS</span>`.

See [docs/localisation.md](localisation.md) for dates (Ethiopian and Gregorian calendars), numbers, phone numbers and names.
