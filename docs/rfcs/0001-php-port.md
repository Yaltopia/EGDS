# RFC 0001: PHP port of every component (`egds/php`)

- Author(s): EGDS maintainers
- Status: Withdrawn (December 2026)

> **Withdrawn.** EGDS components are plain HTML and CSS, and Laravel Blade, WordPress, Drupal, Twig and plain PHP can use that HTML as it is. A separate package would duplicate the markup and drift from it. Teams copy the HTML from the component explorer into their templates. The rest of this RFC is kept for the record.

- Discussion: tracking issue "PHP port of EGDS components" (created by `scripts/issues/create-port-issues.mjs`)

## Summary

Publish a Composer package, `egds/php`, that renders every EGDS component as server-side HTML. The markup must be identical to the reference markup in the component explorer. Ministries, regional bureaus and city offices can then use EGDS on the PHP stacks they already run, such as WordPress, Drupal, Laravel and plain PHP, without React.

## User need and evidence

A large share of Ethiopian public-sector websites run on PHP content management systems, and are maintained by small teams or vendors who do not use a JavaScript build step. The EGDS core is already plain HTML and CSS. What these teams lack is a safe, tested way to produce that markup from PHP, with escaping, translations and accessibility attributes handled for them.

## Detailed design

- **Package:** `egds/php` on Packagist. It needs PHP 8.1 or later and has no runtime dependencies. It is MIT-licensed, and every file carries an SPDX header.
- **Location:** `packages/php/` in this monorepo. It is versioned together with `@egds/tokens` and `@egds/react` through Changesets and a release tag.
- **API:** one static method per component, returning an HTML string. Text is escaped by default, and named arguments mirror the React props:

  ```php
  use Egds\Components\Button;
  use Egds\Components\TextInput;

  echo Button::render(text: 'ቀጥል', variant: 'primary');
  echo TextInput::render(id: 'name', label: 'ሙሉ ስም', hint: 'በመታወቂያዎ ላይ እንዳለው', autocomplete: 'name');
  ```

- **Styles:** the package ships no CSS of its own. Sites load `tokens.css` and `styles.css` from `@egds/tokens` and `@egds/react` (or the CDN or static copy), so there is a single source of styling.
- **Translations:** components never hard-code text. Every string is an argument, and an optional `Egds\I18n` helper loads the shared string catalogue (am, om, ti, so, aa, en) once it exists.
- **Ethiopian calendar:** `Egds\Calendar` uses the same conversion as `site/egds-calendar.js`, and shares its test vectors.
- **Integrations (separate issues, after the core):** a WordPress block and shortcode plugin, a Drupal theme, Blade components and a Twig extension. Each wraps `egds/php`, and none forks the markup.

## Quality gates (CI, required)

- **Markup parity:** PHPUnit snapshot tests compare each component's output with the reference HTML generated from `scripts/site/registry.mjs`. A difference fails the build.
- **Escaping:** every text argument is tested with `<script>` and with quote-breaking input.
- **Accessibility:** the rendered HTML is run through axe-core (headless Chromium) with the same rules as the React package.
- **Static analysis and style:** PHPStan level 8 and PHP-CS-Fixer (PER coding style).
- **Licences:** the licence allowlist (CONTRIBUTING Rule 5) is extended to Composer dependencies.
- **PHP versions:** the CI matrix covers PHP 8.1, 8.2, 8.3 and 8.4.

## Accessibility

There is no change to the accessibility model. The PHP output is the same markup that already passes axe-core and keyboard review in the explorer.

## Localisation

All text is passed in by the caller. The calendar helper handles Pagume leap years. Dates are stored as ISO 8601.

## Alternatives and prior art

- _Copy-and-paste HTML only:_ this is error-prone. Escaping and `aria-describedby` wiring are easy to get wrong.
- _Twig-only templates (as in GOV.UK Frontend's Nunjucks macros):_ these exclude plain-PHP and WordPress teams. Twig becomes an integration on top of the core instead.
- _Web components:_ these need JavaScript, which fails the no-JS requirement for core content.

## Breaking changes and migration

None. This adds a new package.

## Unresolved questions

- The Packagist vendor name (`egds/php` or `yaltopia/egds`).
- Whether WordPress support should ship as a block theme or as a plugin.
