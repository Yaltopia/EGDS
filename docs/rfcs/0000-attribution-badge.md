# RFC: Attribution badge ("Powered by EGDS")

- Author(s): Kirubel Kibru
- Status: Draft
- Discussion: https://github.com/Yaltopia/EGDS/pull/72

## Summary

A small, optional footer link that says a site is built with EGDS: the EGDS mark, the words "Powered by EGDS" and a link to the EGDS website. It makes adoption visible, sends designers and developers back to the system, and tells visitors that EGDS is a community open-source project, so the badge never suggests that a site is an official government service.

## User need and evidence

- **Teams that adopt EGDS want to credit it, and today each one improvises.** The first non-government adopter is the Ethiopian Outsourcing Association (EOA) site, a private industry association. It needed a credit line in its footer and had to design one. Without a shared component, every adopter writes its own wording and markup, and some will imply more than they should, for example "Official Ethiopian Government design".
- **Brand policy needs a safe default.** [docs/brand-policy.md](../brand-policy.md) says EGDS must never make a site look like a real government service, and that the project name identifies this project. A shared badge puts that rule into the markup. Its accessible name says "a community open-source project", and it carries no emblem, flag or agency mark (Rule 9).
- **Maintainers need to see adoption.** A consistent link to `https://egds.yaltopia.com/` with a fixed accessible name makes adopting sites easy to find, and backs the adoption evidence the RFC process asks for.

## Detailed design

### Markup (reference HTML)

```html
<a class="egds-attribution" href="https://egds.yaltopia.com/">
  <svg class="egds-attribution__mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <rect class="egds-attribution__tile" width="24" height="24" rx="6" />
    <rect class="egds-attribution__bar" x="5" y="6" width="14" height="3" rx="1.5" />
    <rect
      class="egds-attribution__bar egds-attribution__bar--2"
      x="5"
      y="10.5"
      width="14"
      height="3"
      rx="1.5"
    />
    <rect
      class="egds-attribution__bar egds-attribution__bar--3"
      x="5"
      y="15"
      width="14"
      height="3"
      rx="1.5"
    />
  </svg>
  <span class="egds-attribution__text">
    <span class="egds-attribution__pre">Powered by</span>
    <span class="egds-attribution__name">EGDS</span>
  </span>
  <svg class="egds-attribution__go" viewBox="0 0 12 12" aria-hidden="true" focusable="false">…</svg>
  <span class="egds-visually-hidden">
    (the Ethiopian Government Design System, a community open-source project)</span
  >
</a>
```

A two-line signature: the EGDS mark on a tile, a small "Powered by" over the name, and an arrow that shows the link leaves the site. On hover the card lifts, a light passes across it and the three bars of the mark draw in one after another. All of that motion stops under `prefers-reduced-motion`.

The mark is the EGDS favicon (`site/favicon.svg`), the project's own mark. It is drawn with `currentColor`-free classes so tokens colour it.

### React

```tsx
<AttributionBadge />                                   // English defaults
<AttributionBadge label="በ EGDS የተገነባ" description="…" />   // every string is a prop
<AttributionBadge tone="inverse" />                    // on dark footers
```

| Prop          | Type                     | Default                                                                                      |
| ------------- | ------------------------ | -------------------------------------------------------------------------------------------- |
| `label`       | `ReactNode`              | `Powered by EGDS` (with `EGDS` in `<b>`)                                                     |
| `description` | `string`                 | `(the Ethiopian Government Design System, a community open-source project)`, visually hidden |
| `href`        | `string`                 | `https://egds.yaltopia.com/`                                                                 |
| `tone`        | `'default' \| 'inverse'` | `'default'`                                                                                  |

### Styles (`packages/react/src/css/attribution.css`)

Tokens and logical properties only:

```css
.egds-attribution {
  display: inline-flex;
  align-items: center;
  gap: var(--egds-space-2);
  min-block-size: 44px; /* WCAG 2.5.8 target size, with room to spare */
  padding-block: var(--egds-space-1);
  padding-inline: var(--egds-space-1) var(--egds-space-3);
  border: var(--egds-border-width-thin) solid var(--egds-color-border-subtle);
  border-radius: var(--egds-radius-full);
  color: var(--egds-color-text);
  font-size: var(--egds-font-size-sm);
  text-decoration: none;
}
.egds-attribution:hover {
  border-color: var(--egds-color-action-primary);
}
.egds-attribution__mark {
  inline-size: 1.75em;
  block-size: 1.75em;
  flex: none;
  fill: var(--egds-color-text);
}
.egds-attribution__bar {
  fill: var(--egds-color-surface);
}
.egds-attribution__bar--muted {
  opacity: 0.75;
}
.egds-attribution__bar--accent {
  fill: var(--egds-color-action-primary);
}
.egds-attribution--inverse {
  color: var(--egds-color-surface);
}
```

The focus style is the shared one. No motion beyond the shared hover transition, which stops under `prefers-reduced-motion`.

### States

Default, hover, focus and active (pressed) states use the shared link states. The badge is never disabled, never shows an error and never loads.

### Ethiopic and Latin examples

| Language                            | Visible label       | Status                                             |
| ----------------------------------- | ------------------- | -------------------------------------------------- |
| English                             | Powered by **EGDS** | Final                                              |
| Amharic                             | በ **EGDS** የተገነባ    | Draft, needs a native-speaker review               |
| Afaan Oromo, Tigrinya, Somali, Afar | To be translated    | Through [docs/translations.md](../translations.md) |

The acronym "EGDS" stays in Latin script in every language, because it is the project's name (brand policy, item 4).

### Where it goes

In a site's footer, next to the copyright or credits line. Never in the header, never next to a service's own official marks, and never more than once on a page.

### Prototype in use

The EOA site uses this markup in the footer of every page, on a dark (inverse) footer.

## Accessibility

- **Semantics:** a plain `<a>`. The mark is decorative (`aria-hidden="true"`, `focusable="false"`).
- **Accessible name:** "Powered by EGDS (the Ethiopian Government Design System, a community open-source project)". The hidden description tells screen-reader users what the acronym means and that the project is unofficial. That meets WCAG 2.2 SC 2.4.4 (link purpose in context).
- **Keyboard:** one tab stop, Enter activates it, and the shared focus ring shows.
- **Target size:** at least 44 by 44 CSS px (SC 2.5.8).
- **Contrast:** text and border use tokens that pass 4.5:1 and 3:1 on both `default` and `inverse` grounds (SC 1.4.3, 1.4.11).
- **Forced colours:** the border and text use system colours. The mark keeps its shape through `forced-color-adjust: auto`.
- **Zoom and 320px:** the badge wraps as one inline item and never overflows.

## Localisation

- Every string is a prop. Visible labels are short, but Amharic and Afaan Oromo labels can be up to 40% longer than English. The pill has no fixed width.
- Word order differs: in Amharic the name comes before the verb ("በ EGDS የተገነባ"). That is why the whole label is one prop and not "Powered by" plus a name.
- No dates or numbers.

## Alternatives and prior art

- **Text-only credit line** ("Built with EGDS" in the footer). Simpler, but it does not give adopters a consistent, accessible name or the "unofficial" description. Rejected as the only option. It stays allowed.
- **GOV.UK Design System:** no attribution badge, but services are official, so no disclaimer is needed. EGDS is used by non-government sites too (brand policy item 1), so it needs one.
- **USWDS:** the "official website" banner is the opposite case: it claims official status. EGDS must never ship anything that looks like it.
- **"Made with" badges** (Netlify, Vercel, Astro): common and well understood. This RFC keeps their small size and adds the accessibility and brand-policy rules.

## Breaking changes and migration

None. This is a new, optional component.

## Unresolved questions

1. Should the badge also ship as a static SVG or PNG image for sites that cannot use the CSS, such as email footers or PDFs?
2. Should adopting sites be listed on the EGDS website, and should the badge link to that list instead of the home page?
3. Who reviews the Amharic, Afaan Oromo, Tigrinya, Somali and Afar labels before the component ships?
