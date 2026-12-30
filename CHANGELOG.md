# Changelog: design system

From 1.0.0 a release is an annotated tag `v<semver>` with a GitHub Release,
and the version is independent of the App generation (`docs/extending.md`).
The dated entries below (`YYYYMMDD`) come from before the template.

## Unreleased

## 3.2.1 — 2026-12-30

### For whoever runs it

- Bun 1.5.0 instead of 1.4.4, which has a published advisory rated high
  (GHSA-p268-p2w7-qr8x, fixed in 1.4.5). The version stands only in
  `app/v1/package.json`; the CI reads it from there. The App does not change.
- The CI runs on Linux only. `.github/workflows/windows-portability.yml` is
  gone, and so is the test that every path checks out on Windows. An
  Organization that wants its App checked on Windows keeps that workflow as
  its own.

### For whoever adopts it

- `docs/adoption.md` says how an Organization founds its declared root slot:
  `lazurio module create <Organization>/design-system` places the module at
  the root's `design-system/`, from a LazurioPlatform release with
  Lazurio/LazurioPlatform#1473.
- The verification no longer names `lazurio module setup`, which Lazurio
  does not have (#15): `AGENTS.md` and `docs/adoption.md` check
  `lazurio module readiness <module> --json` for `ready-for-live`. A
  template test fails when a guide names `lazurio module setup` again or
  when `AGENTS.md` or `docs/adoption.md` no longer name
  `lazurio module readiness`. Until Lazurio can read the viewer's pages
  (Lazurio/LazurioPlatform#1886) the verdict is `not-ready`; both say that the
  viewer's readiness is then not verified.

## 3.2.0 — 2026-12-06

### For whoever adopts it

- The design system can be adopted into a person's personal space as well as
  into an Organization (root decision 0261 of LazurioPlatform). It is one
  procedure in `docs/adoption.md`; in the personal space the person founds
  the module alone with `lazurio module create personalspace/brand --stack
  astro`, the repository is a private repository of their own account, there
  are no Teams, and it never runs in production. The slug is `brand`, because
  `lazurio module create` keeps `design-system` for an Organization's root;
  the package keeps its name `design-system`, and a personal module pins it
  as `git+ssh://git@github.com/<login>/brand.git#v<version>`.
- `docs/adoption.md` removes every file only the scaffold had as a command.
- An adopted copy passes `bun run check` (#7): the template's identity test
  checks the placeholders only in the template and, in a copy, that the
  identity is consistent; a brand name of several words no longer counts as
  the other language on its pages.

## 3.1.1 — 2026-12-05

- **A select in an App keeps room for its chevron.** Inside `.ds-app` the
  fields' shorter side padding also took the end padding of a select, so a
  long option, or any option in a narrow select, ran under the chevron. The
  select now keeps the chevron's room at its end and the chevron sits 12 px
  from the edge, as the text does.

## 3.1.0 — 2026-12-04

People who take the design system are guided through making it their own,
and every App of the Marketplace can do the same with one component.

### What people see

- **Getting started** on the viewer's first page: name and summary, logo,
  colour, fonts, voice and samples. Each step says what to give, ticks itself
  off once the brand no longer carries the example's value, opens its page,
  and copies a sentence for the person's agent ("Ask your agent"). It
  can be hidden and disappears when every step is done.
- **How to work with it**: three short tips with their sentences for the
  agent (new modules, changing the brand, presentations and documents).
- **The module's stone** beside the viewer's name instead of the example's
  logo, as in Lazurio's Apps.
- **GettingStarted**, a new component in Astro and React with the same props,
  and its page in the viewer; a button with `data-ds-copy` copies its text
  (`bindCopy`, `copyText`).

### For whoever takes it

- The steps live in `content/getting-started.json` (the template's): the
  viewer reads them, and `docs/adoption.md` (step 7) has the agent walk the
  person through the same steps, ask for what it cannot find and invent
  nothing. The `design-system` skill says how to give a module its App frame
  and its Getting started.
- `app/v1/public/stone.png` is the module's stone, a Lazurio brand asset
  outside the MIT License (`NOTICE`).
- Nothing changes for modules on `#v3.0.0`; they move their pin when they
  want `GettingStarted`.

## 3.0.0 — 2026-12-04

The design system takes Lazurio's own App look as its default: the frame of
an App, depth in three levels, the deep band, the data colours, the dark
theme Grafit and the fresh status palette. The App stays generation `app/v1`
on the stack profile `content@2027.04`. This is a major release: the dark
theme and the status colours change for everyone, and an App takes the new
frame by adding `.ds-app` to its own markup
([From 2.3.0 to 3.0.0](docs/extending.md#from-230-to-300)).

### What people see

- **An App looks like Lazurio.** `.ds-app` is the frame of an App: a grey
  column with the module's mark, a search and the navigation, the page beside
  it and a page head (`PageHeader`) with the title, its help, one line of
  state and one action. Inside it controls are 32 px high, text is 13.5 px
  and buttons and fields are rounded rectangles; a website keeps its larger
  type and the pills.
- **Depth in three levels.** Buttons and fields carry a hairline ring and a
  soft drop instead of a border, firmer on hover and while typing; cards,
  tables and bands have a ring; a card on a grey stage can be lifted
  (`Card tone="lifted"`); menus, dialogs and toasts float with Lazurio's
  floating shadow.
- **Colour with a meaning.** The deep band (`Band`, `BandStat`) is the
  brand's one large colour surface on a screen; data in charts and meters is
  the accent's blue (`data`, `data-soft`, `Meter`). Success, warning and error
  are the fresh palette: emerald, honey and raspberry.
- **The dark theme Grafit.** Stepped greys instead of near-black: the column,
  the page, a card and a selected row each have a step of their own.
- **New components and variants**, in Astro and React with the same props:
  `PageHeader`, `Band`, `BandStat`, `Meter`; `Badge plain`, `Alert inline`,
  `Tabs variant="segmented"`, filter chips (`.ds-chip`), the App frame's
  classes (`.ds-app__*`, `.ds-section-head`). The icon `help-circle` from
  Iconoir. New viewer pages: App frame, Deep band, Meter, Filter chips; the
  example App screen uses the new frame.

### For whoever takes it

- New colour roles: `sidebar`, `data`, `data-soft`, `band`, `band-tile`,
  `band-edge`, `band-ink`, `band-ink-muted`, `band-data`, `band-data-plan`.
  New shadows: `ring`, `control`, `control-hover`, `control-focus`, `raised`,
  `lifted`, `inset`; `float` is now Lazurio's floating shadow. New sizes and
  type roles `app-*`, `meter`, `meter-width`. Every role pair passes the WCAG
  contrast test in both themes.
- An Organization with its own `brand/` keeps its palette; the new roles
  point to its accent and neutral ramps, and the dark roles of Grafit and the
  status colours are values of the template's `tokens/tokens.json`. An
  Organization that wants its own overrides sets them in `brand.roles`.
- An App adds `class="ds-app"` (and the `ds-app__*` parts) to its frame to
  take the App's density and shapes. Nothing changes for a website.

## 2.3.0 — 2026-11-30

### For whoever runs it

- The stack profile release `content@2027.04`: `@lazurio/module-kit` v0.7.0
  instead of v0.6.0. The App takes the pin without the new DEV frame: Astro
  renders its pages without Vite's `transformIndexHtml`, which the frame's
  plugin needs. The brand, the tokens and the screens do not change.

## 2.2.0 — 2026-11-24

### For whoever runs it

- The stack profile release `content@2027.02`: `@lazurio/module-kit` v0.6.0
  instead of v0.4.0. The brand, the tokens and the screens do not change. See
  [From 2.1.0 to 2.2.0](docs/extending.md#from-210-to-220).

## 2.1.0 — 2026-11-18

On the stack profile `content@2026.12`, and ready as an Application of an
Organization (Lazurio decision 0249, Module Standard `MS-19`): a read-only App
whose content changes only in the Module.

### For whoever runs it

- `@lazurio/module-kit` v0.4.0 (profile release `2026.12`); nothing else
  changes. `lazurio module readiness` reports `ready-for-live` with the host
  condition `static-app`: it becomes an Application once the application host
  serves static Applications.

## 2.0.0 — 2026-11-09

The design system becomes a full design system in the look of Lazurio, with
the brand of the invented company Example in one place. The App stays
generation `app/v1` on the stack profile `content@2026.11`. This is a major
release: modules that took 1.0.0 change their own files
([From 1.0.0 to 2.0.0](docs/extending.md#from-100-to-200)).

### Added

- `brand/`: the whole brand in one place: `brand.json` (name, summary in
  Czech and English, repository, palette ramps, fonts, radius, logo,
  illustrations, role overrides), the logo symbol, three own illustrations,
  Inter, Inter Tight and Geist Mono as self-hosted variable WOFF2 files with
  their OFL licences, and the brand pages.
- `tokens/tokens.json`: 33 colour roles for the light and the dark theme,
  the role pairs that must reach WCAG contrast, 12 type roles, space, shadow,
  motion (durations and curves), sizes, z-index and breakpoints;
  `tokens/design.md`, the prose of `DESIGN.md`.
- `bun run tokens` generates from these two sources the CSS custom
  properties (`app/v1/kit/tokens.css`, prefix `--ds-`, light, dark and the
  device's choice), the TypeScript tokens, `@font-face`, the logo and
  illustrations as markup, the favicon and `DESIGN.md` in the DESIGN.md
  format.
- **The package `design-system`**: `package.json` at the root exports the kit
  (`design-system/styles.css`, `design-system/astro`, `design-system/react`,
  `design-system/tokens`, the core). Modules add it as a Git dependency on a
  released tag: `github:LazurioTemplates/design-system#v2.0.0` for templates,
  `git+ssh://git@github.com/<Organization>/design-system.git#v<version>` for
  an Organization's private design system. It is a library, not an App.
- `app/v1/kit/`, the library the package exports: `styles.css`; components
  for Astro and React with the same props and HTML: Button (a busy button
  keeps focus and does not act again: click, Enter, Space, form submission;
  a link with `href` runs its `onClick`, a busy or disabled one neither
  navigates nor runs it), TextField, TextArea, Select,
  Checkbox, RadioGroup, Switch, Table, Card, Dialog (native modal), Nav,
  Breadcrumbs, Tabs, Badge, Tag, Alert, Toast with ToastRegion and
  `useToasts`, EmptyState, Icon and Logo; a framework-free core (class names,
  the components' own words in Czech and English, Lazurio's language
  resolution, dialog, tabs, toast, theme and busy behaviour, contrast);
  48 Iconoir icons (MIT).
- The viewer in Czech at `/` and in English at `/en/`: principles, voice and
  writing, accessibility, when to use what, colour (palette, roles, live
  contrast table), typography, space and shape, motion, icons,
  illustrations, the brand, every component with an example in both themes,
  its states, use, do and don't and code for Astro and React, and one App
  screen built only from the kit. A language and a theme switch.
- Skills for agents: `design-system` (how to use this design system) and the
  Impeccable design skill 4.7.0 (Apache-2.0), vendored from its upstream tag
  by `app/v1/scripts/vendor-impeccable.sh`.
- One way for other modules: the package at a released tag
  ([adoption.md](docs/adoption.md#using-the-design-system-in-another-module)),
  as the Module Standard asks ("a design system's assets come as a dependency
  on its package, never by a relative path").
- Tests: the token sources, contrast of every role pair in both themes,
  generated files up to date, the kit's CSS made only of tokens, the icons,
  the package installed from Git into clean Astro and React (Vite,
  TypeScript 7) projects and built there, both languages of every page and of
  the components' words, one language per screen, the static build, the
  parity of the Astro and React components, a busy button that does not act
  again in a real browser (Chrome), and the template contract.
- Screens for the Marketplace in `docs/screenshots/cs/` and
  `docs/screenshots/en/`.

### Changed

- `docs/adoption.md`: an Organization whose design system has an unrelated
  history (the one this template grew out of) merges the release once with
  `--allow-unrelated-histories` and keeps its repository (issue #3); the
  identity now lives in `brand/brand.json` and `brand/README.md`.
- One rule for merging a release, the same in `AGENTS.md`,
  `docs/adoption.md` and `docs/extending.md`: the template's side for code
  and components, the Organization's for its brand, brand tokens and content,
  generated files regenerated, a file that mixes both resolved with the
  person.
- The colour of focus is neutral ink; the primary button is black in light
  and white in dark.

### Removed

- `BASELINE.md`, `INITIALIZATION.md`, `content/brand/colors/tokens.json` and
  the 1.0.0 content (`content/brand`, `components`, `patterns`, `writing`,
  `templates`, `examples`): their guidance is in `DESIGN.md` and the new
  pages; the tokens are in `brand/brand.json` and `tokens/tokens.json`.
- The 1.0.0 viewer, `app/v1/src/tokens.ts` and `app/v1/src/styles/global.css`;
  `@astrojs/markdown-remark` (the viewer no longer rewrites links).

### For adopted modules

- An adopted design system merges `v2.0.0`, takes the template's side outside
  `brand/` and puts its own palette, roles and texts into `brand/`
  ([From 1.0.0 to 2.0.0](docs/extending.md#from-100-to-200)).
- After that, the Organization releases its design system (a tag); its
  modules depend on that release
  ([adoption.md](docs/adoption.md#9-release-the-organizations-design-system)).
- A module that took 1.0.0 as a subtree deletes the subtree and its lock and
  adds the package
  ([adoption.md](docs/adoption.md#moving-from-a-subtree)).
- A module that copied `tokens.json` with a sync script deletes the copy, its
  lock and the script and adds the package
  ([adoption.md](docs/adoption.md#moving-from-a-copy-with-a-lock-and-a-sync-script)).

## 1.0.0 — 2026-11-03

The first release as a public template of the Marketplace of Lazurio. The App
stays generation `app/v1`.

### Added

- `LICENSE` (MIT) and `NOTICE`: what the license covers, that the brand is
  fictional, and the third-party notes (no font, image or icon file is
  distributed; Inter and JetBrains Mono are named in the font stacks only).
- `docs/adoption.md`: how an agent adopts the template into another
  Organization (live rights, name collision, `lazurio module create`, a merge
  that keeps the release as an ancestor, the Organization's own brand, Teams
  last, nothing published without the person's instruction).
- `docs/extending.md`: changes within the generation, when the module would
  change generation, taking a newer release by merging its tag, the release
  rules, and how the website, knowledge base and presentations templates
  build on the design system.
- Five screens for the Marketplace card in `docs/screenshots/` (WebP, 1600 px,
  invented content).
- Tests for paths that check out on Windows and for the template contract
  (license, documents, exact versions, Bun in CI, screens).

### Changed

- Stack profile `content@2026.11` of Lazurio: Bun 1.4.2 → 1.4.4, Astro 5.18.2 → 7.4.5,
  `@astrojs/check` 0.9.9 → 0.9.12, TypeScript 5.9.3 → 6.0.3, Biome 2.4.15 →
  2.6.4, `@types/bun` 1.4.2 → 1.4.4, and `@astrojs/markdown-remark` 7.3.5 for
  the `unified()` processor that runs the link rewrite. Every version is
  exact. Biome keeps its Markdown and YAML formatters off, as the profile
  asks. The built pages look the same as before (compared pixel by pixel).
- `bun run check` runs the type check, Biome and every test; CI runs only that
  command, with `concurrency` and a timeout.
- README and AGENTS describe the template; the Module Standard link points to
  `Lazurio/LazurioPlatform`.
- Source: `LazurioTemplates/design-system` publishes the template, with fresh
  Git history from the tree of LazurioExampleOrganization/design-system#7. The
  Organization identity is placeholders (`company` `REPLACE-WITH-ORG-NAME`,
  runtime id `replace-with-org-slug-design-system-v1`, port lease 24902), the
  invented brand is called Example (its wordmark already was), and
  `.github/CODEOWNERS` is not part of the template.

### For adopted modules

Nothing yet: this is the first release.

## 20261027

### Added

- A complete fictional design system as the reference example (issue #5):
  foundations (brand, voice and tone, colour roles for light and dark themes,
  type scale, spacing and radius, iconography), eight components with states,
  usage and accessibility, five patterns including Draft and Publish for
  irreversible actions, writing rules and terminology, three templates
  (research brief, review deck, update e-mail) and four example screens.
- The viewer renders every page of `content/`, the tokens of both themes with
  contrast ratios, a gallery of the components and the example screens, with a
  light and dark switch.
- Tests for the token contract, WCAG AA contrast of the role pairs the
  components use, the content of every layer, links between pages and the
  pages of the build.

### Changed

- `tokens.json` moved from a flat draft palette to primitives, theme roles and
  scales (status `reference`).

## 20261020

### Changed

- Opened from `main`, the viewer App runs as its static build instead of the
  Astro development server: `app/v1/package.json` declares `build_output:
  "dist"` and `static_fallback: "404"`, and the Launchpad builds the commit
  (`astro build`), serves `dist/` with its own small static server and builds
  again after a pull (Module Standard 4.5, LazurioPlatform F58). `dev` stays
  the preview from a worktree. A build contract test checks that the build
  succeeds without the listener and that the health path `/` is a file of
  the output.

## 20261016

### Changed

- Split from the Organization root's in-tree `design-system/` into its own
  repository.
- Adopted the Lazurio Module Standard: the viewer moved from `app/` to
  `app/v1/`, is TypeScript only and reads its listener through
  `@lazurio/module-kit`; preparation (`astro sync`) and a single-process `dev`
  are declared; Bun is pinned to 1.4.2 with a fresh `bun.lock`; `bun run
  check` and `bun test` run in CI.
- The colour tokens now have the shape the viewer reads (`name`, `status`,
  `source`, `colors`) and are validated by a test; the viewer shows the draft
  palette it already used.
- README, AGENTS, ARCHITECTURE and the viewer page are in English.
- BASELINE, INITIALIZATION and the brand content (palette, typography,
  examples) are in English; the palette is described as the draft working
  palette in `tokens.json`.

### Removed

- The listener script that read the module's own lease file and the legacy
  `LAZURIO_RUNTIME_HOST/PORT` pair.
