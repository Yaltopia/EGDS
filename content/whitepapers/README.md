# Whitepapers

Studies of Ethiopian systems that inform EGDS: the Ethiopic script, the Ethiopian calendar and time, the working languages, digital identity, payments, connectivity and how people use public services. Each paper is published on the website at `/whitepapers/` in every language.

## Write a whitepaper

1. Open an issue with the **Whitepaper proposal** template, so others know the topic is taken and can help.
2. Copy [`_template.md`](_template.md) to `content/whitepapers/<short-name>.md` (or `.mdx`). The file name becomes the address: `ethiopic-script-on-the-web.md` is published at `/whitepapers/ethiopic-script-on-the-web/`.
3. Fill in the front matter and write the paper in Markdown. Start sections at `##`; the title comes from the front matter.
4. Run `pnpm site:build`, open `site/en/whitepapers/` to read it, then open a pull request signed off as for any contribution ([CONTRIBUTING.md](../../CONTRIBUTING.md)).

Papers start as `draft`. A maintainer and one reviewer with knowledge of the subject move a paper to `review` and then `published`.

## Front matter

| Field      | Required | What it is                                                                           |
| ---------- | -------- | ------------------------------------------------------------------------------------ |
| `title`    | yes      | Plain title, sentence case                                                           |
| `summary`  | yes      | One or two sentences, shown on the list and at the top of the paper                  |
| `authors`  | yes      | A list of names (and organisations, if they agree)                                   |
| `date`     | yes      | `YYYY-MM-DD`, Gregorian, the last substantial change                                 |
| `status`   | yes      | `draft`, `review` or `published`                                                     |
| `topics`   | yes      | A list, such as `script`, `calendar`, `language`, `identity`, `services`, `access`   |
| `language` | no       | The language the paper is written in, `en` by default (`am`, `om`, `ti`, `so`, `aa`) |
| `licence`  | no       | `CC BY 4.0` by default, like all EGDS documentation                                  |

## Markdown or MDX

Both are accepted. MDX files are rendered as Markdown for now: write Markdown, tables and images, but no `import`, `export` or `<Components>`; the build stops and says which line if a paper uses them. When the site gains MDX components (charts, interactive examples), papers that use them will work without being rewritten.

## Rules

- **Evidence first.** Cite sources with links: laws and directives, standards (Unicode, ISO), published research, official statistics, and your own research with its method. Say what you do not know.
- **No personal data.** Research with people is reported in summary, with consent, and without names or anything that identifies a person.
- **Independent.** Papers are the authors' work, not positions of any government body. Do not use the national emblem or agency logos.
- **Plain language.** Write for civil servants, designers and developers. Explain terms the first time.
- Images go in `content/whitepapers/images/` with alternative text, and must be yours or openly licensed (say which licence).
