---
title: "Colour"
description: "Grey, white, black and one accent. Colour is used by role, not by shade, and every role has a value for the light and the dark theme."
do:
  - "Use roles (`ink`, `surface`, `accent`), never a shade of the palette directly."
  - "Keep the accent sparing: a link, the active state, one word of a heading."
  - "Keep the signal colours for results the system reports."
dont:
  - "Do not add a second colour ramp or gradients on surfaces."
  - "Do not use signal colours as decoration or accent."
  - "Do not turn the primary button blue."
---

## Roles instead of shades

The brand's palette has a neutral grey ramp, one accent ramp and three signal ramps (red, amber and green). Components and pages never reach into the palette directly: they use **roles**. A role says what the colour is for and points to a different step of the palette in each theme. That is what makes the dark theme work and the brand replaceable in one place.

## Three layers of colour

- **Surfaces and lines** (`bg`, `surface`, `line`) make the calm ground. Paper behind the page, white objects on it, hairlines between them.
- **The accent** (`accent`) appears in only a few places of a page. It never carries structure.
- **Signal** (`success`, `warning`, `danger`, `info`) reports a result. Always together with an icon and a word.

## The dark theme

The dark theme is Grafit: stepped greys instead of near-black, so every layer has its own step. The App's column is the darkest, the page a step lighter, a card lighter again, a grey area in a card and a selected row lighter still. Some of these steps are not in the brand's palette; the roles name them directly. Text is light, the accent lighter so it keeps its contrast, and the primary button is light. The theme follows the device until the person chooses; the choice is the `data-theme` attribute on `<html>`.

## Data and the deep band

Charts and meters draw data in `data` on the soft step `data-soft`, the accent's blue: data is where an App shows colour. The deep band (`band`) is the brand's one large colour surface on a screen, with its tiles (`band-tile`), its edge (`band-edge`), white text (`band-ink`), light-blue labels (`band-ink-muted`) and its own data colours (`band-data`, `band-data-plan`).

## Signal colours

Success, warning and error report a result: an emerald, a honey and a raspberry, each with its soft surface and line. They never decorate, and a state always carries its icon and word as well.

## Contrast

The tests compute the contrast of every pair the components use, and the table below shows it. Text needs at least 4.5:1, graphics and field boundaries 3:1. `ink-faint` is below the line for text and therefore is never text.
