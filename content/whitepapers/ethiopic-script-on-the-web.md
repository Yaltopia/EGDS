---
title: Ethiopic script on the web for public services
summary: What designers and developers need to know to set Amharic, Tigrinya and other Ethiopic-script languages well on public websites, and what EGDS does about it.
authors:
  - EGDS contributors
date: 2026-12-13
status: draft
topics: [script, typography, language]
language: en
licence: CC BY 4.0
---

## Why this matters

Amharic and Tigrinya, two of Ethiopia's working languages, are written in the Ethiopic script (Ge'ez, ፊደል). Many public websites still show Ethiopic text in a fallback font, at Latin sizes and line heights, or as boxes on phones that lack a font. People who read Ethiopic first should get text as readable as English text.

This draft collects what EGDS already relies on. It needs review by typographers and native readers.

## The script in Unicode

Ethiopic is an abugida: each character is a consonant with a vowel order (ሀ ሁ ሂ ሃ ሄ ህ ሆ). Unicode encodes it in five blocks:

| Block               | Range           |
| ------------------- | --------------- |
| Ethiopic            | U+1200–U+137F   |
| Ethiopic Supplement | U+1380–U+139F   |
| Ethiopic Extended   | U+2D80–U+2DDF   |
| Ethiopic Extended-A | U+AB00–U+AB2F   |
| Ethiopic Extended-B | U+1E7E0–U+1E7FF |

Amharic and Tigrinya use mostly the first block. A web font subset for those languages can cover U+1200–U+139F and stay small; the extended blocks matter for other languages written in the script and for scholarly text.

## Punctuation and numbers

- The traditional word separator is ፡ (U+1361). Modern text mostly uses a space, and EGDS content uses spaces.
- ። (U+1362) ends a sentence; ፣ (U+1363) is the comma; ፤ (U+1364) the semicolon; ፧ (U+1367) the question mark, though `?` is common.
- Ge'ez numerals (፩ ፪ ፫ … ፲ ፻ ፼) have no zero and are not positional. Services use Western digits for amounts, IDs and phone numbers; Ge'ez numerals appear in formal and religious dates. Forms should accept both where people may type either (EGDS's one-time code field turns Ge'ez digits into Western ones).

## Setting the text

- **Size.** Ethiopic characters carry detail (the vowel marks) at small sizes. EGDS sets body text at 19px on large screens and never below 16px.
- **Line height.** Ethiopic needs more space between lines than Latin. EGDS uses about 1.8 for Amharic and Tigrinya paragraphs through `:lang(am)` and `:lang(ti)`, against 1.5 for Latin.
- **No faux styles.** Most Ethiopic fonts have no italic; browsers then slant the letters, which hurts reading. Use weight, not italic, for emphasis.
- **Line breaking.** Lines break at spaces. Avoid `text-align: justify`, which stretches spaces unevenly in short Ethiopic lines.
- **Mixed text.** Amharic pages often contain Latin names, URLs and numbers. Pair an Ethiopic face with a Latin face of similar weight and x-height, or use one family that covers both.

## Fonts

EGDS currently ships Noto Sans Ethiopic and Abyssinica SIL (SIL Open Font License 1.1), self-hosted and subset to the Ethiopic ranges with `unicode-range`, and plans to add typefaces from Font.et. Self-hosting matters: a font from a third-party service may be slow or blocked, and a missing font shows boxes or a poor system fallback.

## Language tagging

Every page and every passage in another language carries a `lang` attribute (`am`, `ti`, `om`, `so`, `aa`, `en`). Screen readers pick a voice from it, browsers pick fonts and hyphenation from it, and EGDS's line-height rules depend on it. Afaan Oromoo, Somali and Afar are written in the Latin script and get Latin settings.

## What this means for EGDS

- Keep body text at 16px or more and Ethiopic line height near 1.8.
- Test every component with real Amharic text, including long words in buttons and labels.
- Self-host subset fonts; never rely on a system Ethiopic font.
- Accept Ge'ez and Western digits in inputs where people may type either.

## Open questions

- Readability research with Ethiopic readers on low-cost phones: which sizes and line heights work best?
- Which Font.et faces work best for interface text at small sizes?
- How should search match spelling variants (ሀ, ሐ, ኀ; ሰ, ሠ; አ, ዐ; ጸ, ፀ) that many readers treat as the same letter?

## Sources

1. The Unicode Consortium, _The Unicode Standard_, chapter 19 (Africa), Ethiopic. <https://www.unicode.org/versions/latest/>
2. W3C, _Ethiopic Layout Requirements_ (draft). <https://www.w3.org/TR/elreq/>
3. W3C, _Language tags in HTML and XML_. <https://www.w3.org/International/articles/language-tags/>
4. Google Fonts, _Noto Sans Ethiopic_. <https://fonts.google.com/noto/specimen/Noto+Sans+Ethiopic>
