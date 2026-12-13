# RFC: Interactive Basketball File Upload component (`@egds/react/basketball-upload`)

- Author(s): Henok Ashenafi (@henokashenafi)
- Status: Draft
- Discussion: <https://github.com/Yaltopia/EGDS/pull/57>
- Reference implementation: <https://github.com/henokashenafi/basketball-file-upload>

## Summary

Add an optional, progressive-enhancement drag-and-drop file upload component (`BasketballUpload`) to `@egds/react` (with a zero-dependency vanilla JS / Web Component counterpart), adapted from `henokashenafi/basketball-file-upload`. It pairs a standard, keyboard-accessible `<input type="file">` with an SVG hoop, parabolic drag trajectory guide, net-deformation animation, and optional celebration feedback when a file is attached, while leaving the existing `file-upload` component unchanged for formal services.

## User need and evidence

Standard `<input type="file">` controls give minimal visual feedback during drag-and-drop: users often cannot tell whether a drop zone is active or whether a file was attached before submitting a form.

While formal ministry applications and low-bandwidth workflows should continue to use the minimal `file-upload` pattern, interactive and youth-facing public digital services—such as civic education portals, school/university registration campaigns, public sports/community programmes, and digital literacy onboarding—benefit from clear, engaging drop-zone affordances and unmistakable attachment confirmation.

The prototype in `henokashenafi/basketball-file-upload` demonstrates that this interaction can be built in plain JavaScript/SVG/Canvas with zero external runtime dependencies (no third-party animation or confetti packages).

## Detailed design

To meet EGDS standards (`CONTRIBUTING.md` Rules 5–7), the prototype must be adapted from its current standalone dark/Tailwind implementation into an EGDS-compliant component:

- **Package & exports:**
  - React component at `packages/react/src/components/BasketballUpload/BasketballUpload.tsx`, exported via subpath `@egds/react/basketball-upload` so teams opt in without adding bytes to `@egds/react` or other components.
  - Styles at `packages/react/src/css/basketball-upload.css` using `.egds-basketball-upload*` classes and `@egds/tokens` CSS custom properties only.
  - Documentation page at `docs/components/basketball-upload.md` and explorer entry in `scripts/site/registry-states.mjs` / `registry-extra.mjs`.
  - Zero runtime dependencies (pure React + DOM/SVG/Canvas APIs).

- **API (React):**

  ```ts
  export interface BasketballUploadProps {
    id: string;
    name?: string;
    accept?: string;
    maxSizeBytes?: number;
    title?: string;
    subtitle?: string;
    buttonText?: string;
    dragHintText?: string;
    successText?: string;
    errorMessage?: string;
    allowGlobalDrop?: boolean;
    enableConfetti?: boolean;
    onFileSelect?: (file: File) => void;
    onError?: (reason: 'type' | 'size', file: File) => void;
    className?: string;
  }
  ```

- **Tokens & progressive enhancement:**
  - Replace all raw palette values in the prototype (`#0f172a`, `#ea580c`, `#fb923c`, Tailwind utility classes) with EGDS semantic tokens (`--egds-color-surface`, `--egds-color-surface-muted`, `--egds-color-text`, `--egds-color-border-input`, `--egds-color-action-primary`, `--egds-color-success`, `--egds-color-danger`, `--egds-color-focus`, `--egds-touch-target-min`).
  - Use logical CSS properties (`padding-inline`, `margin-block`, `inset-inline-start`) rather than physical `left`/`right` properties.
  - Render a real `<input type="file">` inside the component so the control still submits files in plain HTML forms if JavaScript fails or before hydration.

- **Examples in Ethiopic and Latin scripts:**

  ```tsx
  // Amharic (Ethiopic script)
  <BasketballUpload
    id="cv-upload-am"
    name="document"
    accept=".pdf,.jpg,.jpeg"
    maxSizeBytes={5 * 1024 * 1024}
    title="ፋይልዎን እዚህ ይጣሉ"
    subtitle="የተፈቀዱ ፋይሎች፡ PDF ወይም JPG (እስከ 5 ሜባ)"
    buttonText="ፋይል ይምረጡ"
    dragHintText="ፋይሉን ወደ ቅርጫቱ ለመላክ ይልቀቁ"
    successText="ፋይሉ ተያይዟል"
    onFileSelect={handleFile}
  />

  // Afaan Oromoo (Latin script)
  <BasketballUpload
    id="cv-upload-om"
    name="document"
    accept=".pdf,.jpg,.jpeg"
    maxSizeBytes={5 * 1024 * 1024}
    title="Faayila keessan asitti buusaa"
    subtitle="Faayiloota hayyamaman: PDF ykn JPG (hanga 5 MB)"
    buttonText="Faayila filadhu"
    dragHintText="Faayila gara gundichaatti erguuf gadi lakkisaa"
    successText="Faayilli qabameera"
    onFileSelect={handleFile}
  />
  ```

## Accessibility

Adapting the prototype to meet **WCAG 2.2 level AA** and EGDS `docs/accessibility.md` requires several explicit changes from the upstream prototype:

- **Keyboard reachability & focus ring:** In `henokashenafi/basketball-file-upload`, `<input type="file">` uses `display: none` (`className="hidden"`) inside a `<label>`, which prevents keyboard focus. The EGDS implementation must keep the file input visually hidden using `.egds-visually-hidden` (or trigger it via an accessible `<button type="button">` using the shared `Button` component) so `Tab`, `Enter`, and `Space` operate the picker and show the shared `--egds-color-focus` yellow focus indicator.
- **Target size:** The interactive button and drop target must meet `--egds-touch-target-min` (at least 44×44px).
- **Screen-reader announcements:** Add an `aria-live="polite"` status region announcing the attached file name and size (or validation errors when `accept` / `maxSizeBytes` checks fail), rather than relying solely on the visual pill and confetti animation.
- **Decorative graphics:** Mark the SVG backboard, hoop, net, trajectory guide, and celebration canvas `aria-hidden="true"`.
- **Reduced motion (`prefers-reduced-motion: reduce`):** Unlike the prototype (which scales confetti particles down to 0.3×), the EGDS version must skip the parabolic flight animation, net-physics loop, and confetti canvas entirely when `prefers-reduced-motion: reduce` matches, immediately showing the confirmation state and calling `onFileSelect`.
- **Automated & manual testing:** Add unit, keyboard, and `axe-core` tests in `packages/react/test/BasketballUpload.test.tsx`, verify contrast of any token pairings in `packages/tokens/test/contrast.test.ts`, and test at 200% zoom, 320px width, and with a screen reader (NVDA / TalkBack).

## Localisation

- **No hard-coded strings (Rule 7.2):** Every visible label (`title`, `subtitle`, `buttonText`, `dragHintText`, `successText`, error text) is a prop with clear English defaults and zero hard-coded English inside the component.
- **Text expansion & Ethiopic typography:** Layout uses flexible heights (`min-height` rather than fixed `height` on text blocks) and logical properties so Amharic, Tigrinya, Afaan Oromoo, Somali, and Afar strings expanding up to 40% do not clip or overflow.
- **Numbers & size formatting:** File size limits and selected-file sizes are formatted using standard SI units (`KB` / `MB`) and respect locale formatting.

## Alternatives and prior art

- **Existing EGDS `file-upload` (`scripts/site/registry.mjs`), GOV.UK File upload, and USWDS File input:** All three use a clean, minimal file input suited to high-stakes public forms (passports, tax filings, benefits). This RFC proposes keeping `file-upload` as the primary default and positioning `BasketballUpload` strictly as an opt-in interactive variant (or separate subpath) so core services stay under the 200 KB page-weight budget.
- **Keeping `basketball-file-upload` external:** Teams needing playful onboarding can already install `basketball-file-upload` directly, but bringing an EGDS-tokenised, accessible, localisation-ready version into the ecosystem avoids dark-only hardcoded styles, inaccessible hidden inputs, and English-only strings.

## Breaking changes and migration

None. This is an additive proposal; the existing `file-upload` component and tokens are unaffected.

## Unresolved questions

1. Should `BasketballUpload` live as an opt-in subpath in `@egds/react` (`@egds/react/basketball-upload`) or in a separate optional package (e.g. `@egds/extras` / community showcase) to preserve the core package's formal public-service focus?
2. Should `allowGlobalDrop` (attaching `dragenter`/`drop` listeners to `window`) default to `false` in `@egds/react` to avoid conflicts when a form contains multiple file inputs on one page?
3. What bundle-size budget should apply to optional animated SVG/Canvas components relative to the 200 KB first-load site target?
