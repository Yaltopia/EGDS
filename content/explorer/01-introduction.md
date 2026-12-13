# Introduction

The Ethiopian Government Design System (EGDS) is a free, open-source set of components, styles and guidance for Ethiopian public websites and digital services. It helps a ministry, bureau, city office or agency build a service that people can use on a low-cost phone, in their own language and script, and with assistive technology.

EGDS is a community project. It is not an official government product, and using it does not make a site official.

## Why it exists

- **One way of doing common things.** People should not have to learn a new date picker, a new error message or a new sign-in on every government site.
- **Ethiopic first.** Every component is tested with Ge'ez script, the Ethiopian calendar, birr, `+251` phone numbers and Fayda ID numbers, alongside Latin script.
- **Accessible by default.** Components meet WCAG 2.2 AA: keyboard use, screen readers, 44px targets and enough contrast.
- **Fast on slow networks.** Plain HTML and CSS first, with JavaScript only where it helps. Every page works before the script loads.
- **Free to reuse.** Code under MIT, content under CC BY 4.0. No national emblem or agency marks are included; see the [brand policy](docs/brand-policy.md).

## How to read this explorer

| On each component    | What it shows                                                                                                               |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Status**           | **Stable**: in the React package, with tests. **Draft**: reference HTML and CSS, open for comment (an RFC).                 |
| **Preview**          | The component live. Switch the language to test it in Ethiopic, Latin or Arabic script, and the width to see it on a phone. |
| **HTML** / **React** | Code to copy. The HTML works in any server template: Laravel Blade, Django, Rails.                                          |
| **States**           | Every state it can be in: hover, focus, error, disabled, open.                                                              |
| **Usage policy**     | When to use it, when not to, the rules, accessibility and how to write its content.                                         |

Search with the box above the list, or press <kbd>/</kbd>. Press <kbd>Ctrl</kbd> <kbd>K</kbd> to search the whole site.

## Keep improving it

EGDS gets better when the people who build and use public services take part. Report a problem from any component, propose a component your service needs, help translate the sample text, or write a study of an Ethiopian system as a whitepaper. Start with the [contributing guide](CONTRIBUTING.md).
