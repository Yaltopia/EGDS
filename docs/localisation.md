# Localisation

## Languages

Components must support at least: **Amharic (am)**, **Afaan Oromoo (om)**, **Tigrinya (ti)**, **Somali (so)**, **Afar (aa)** and **English (en)**. Amharic and Tigrinya use Ethiopic (Ge'ez) script. Afaan Oromoo, Somali and Afar use Latin script.

Components must also work in **Arabic (ar)**, written right to left, which some services use alongside these languages. The component explorer previews every component in Arabic. Set `dir="rtl"` with `lang="ar"`; because components use logical CSS properties, they mirror without extra code. Mirror directional icons, such as arrows, and not others.

## Rules for components

- Do not hard-code user-facing strings. Every string is a prop with an English default.
- Set `lang` on content when it differs from the page language, so screen readers pronounce it correctly.
- Leave room for text expansion of up to 40%. Do not use fixed-width text containers.
- Use logical CSS properties.

## Typography for Ethiopic script

- Recommended font: **Noto Sans Ethiopic** (OFL-1.1), with **Noto Sans Arabic** for Arabic. The token stack falls back to Nyala (Windows) and system fonts. Load each with a `unicode-range`, so a page downloads only the scripts it shows. Content must stay readable if web fonts fail to load.
- Ethiopic glyphs are visually dense. The base line-height is **1.6**, and body text should not go below 16px.
- Do not use faux bold or italic on Ethiopic text. Use font weight only, and avoid italics.
- Ethiopic punctuation (`።` full stop, `፣` comma, `፤` semicolon) must not be replaced with Latin punctuation.

## Ethiopian calendar (Ethiopian date picker and date input)

- 13 months: 12 months of 30 days, plus **Pagume** with 5 days (6 in a leap year).
- The year is about 7–8 years behind the Gregorian year. New Year (Meskerem 1) falls on 11 September, or 12 September before a Gregorian leap year.
- Services must be able to choose the input calendar, store dates in an unambiguous ISO 8601 form, and show the other calendar's equivalent when that helps.

## Ethiopian time

Local time is often counted from dawn: 1 o'clock in Ethiopian time is 7:00 in the international convention. Time displays must say which convention they use. Avoid ambiguous bare times on official notices.

## Numbers and currency

- Use Arabic numerals in forms. Ge'ez numerals (፩ ፪ ፫) are for display only, when a service needs them.
- Currency: Ethiopian birr, `ETB` / `ብር`. Format with `Intl.NumberFormat('am-ET', { style: 'currency', currency: 'ETB' })`.
- Phone numbers: accept `09…`, `07…`, `+2519…` and `+2517…` with spaces, and normalise them on the server.
