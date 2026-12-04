---
name: design-system
description: Use whenever you build, change or review anything people see for this Organization, give a module its App frame or its Getting started (an App screen, a website or knowledge base page, a document, a presentation, an e-mail) or take this design system into another module. It says where the rules are, which component fits which need, how to use the kit from Astro or React, and what to check before handing over. The rules of this design system win over any other design advice.
---

# Using the design system

## Read first

1. `DESIGN.md` at the root of the design system: principles, tokens, components,
   motion, voice, accessibility, when to use what.
2. The page of each component you use: `content/en/components/<name>.md`
   (Czech beside it in `content/cs/`), or the viewer App.

## Build with the package, never around it

- The module depends on the package `design-system` at a released tag
  (`docs/adoption.md` of the design system): in a template
  `"design-system": "github:LazurioTemplates/design-system#v<version>"`, in an
  Organization `"design-system": "git+ssh://git@github.com/<Organization>/design-system.git#v<version>"`.
  Never a copy, a subtree, a relative path or a branch.
- Styles: import `design-system/styles.css` once. It brings the tokens, the
  brand's fonts, base styles and every component.
- Astro: `import { Button } from "design-system/astro";`. React:
  `import { Button } from "design-system/react";`. Both take the same props
  and render the same HTML.
- Values in your own CSS only as tokens: `var(--ds-color-ink)`,
  `var(--ds-space-16)`, `var(--ds-radius-md)`, `var(--ds-duration-base)`. In
  TypeScript (charts, canvas, e-mail) from `design-system/tokens`.
- A component you need is missing, or one needs a new variant: propose it in
  the design system (its `docs/extending.md`), release it, then move the pin;
  do not style your own copy.

## Decide

- One primary action per screen (`variant="primary"`); the rest secondary,
  soft or quiet.
- A state is colour, icon and word: `Badge` with a tone; never colour alone.
- A result the person moves on from: `Toast`. A problem to act on: `Alert`
  in the page. A wrong field: its `error`. Nothing there yet: `EmptyState`
  with the next step.
- Send, publish, pay, delete: prepare a draft, confirm in a `Dialog` whose
  button names the action, act only after the confirmation.

## An App of the Organization

- Wrap the App in the App frame (`.ds-app`, the viewer's page "App frame"):
  the column with the module's stone, its name and the Organization, the
  navigation, and the page with `PageHeader` (title, help, one line of
  state, one action).
- Give a new module "Getting started" (`GettingStarted`): three to six steps
  that make it the Organization's own, each ticked off by the data, with the
  place in the App and a sentence for the agent. Keep the steps in one file
  the agent reads too, and walk the person through them after an adoption.

## Language

Pages and components speak Czech or English (`locale` on components that say
words of their own). Resolve the page's language with `resolveLocale()` from
`design-system`: the person's explicit choice, then Lazurio's
language (`readLazurioLocale()`), then Czech. One screen, one language. Format
numbers and dates with `Intl` in that language.

## Check before handing over

- `bun run check` in the module.
- In a browser: both themes, both languages, 390 px and 1280 px wide, the
  keyboard alone (Tab, Enter, Space, Escape, arrows), reduced motion.
- Contrast comes from the tokens; a colour you computed yourself must reach
  4.5:1 for text and 3:1 for graphics (`contrast()` from `design-system`).
