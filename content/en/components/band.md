---
title: "Deep band"
description: "The brand's one large colour surface on a screen. It holds the figure that matters most there and the few figures that follow it."
do:
  - "Put at most one lead figure (`lead`) and two or three tiles (`tile`) in a band."
  - "Write a short line under a figure that says what it means (\"Paid in full\")."
  - "Draw a chart in a band with the band's colours (`band-data`, `band-data-plan`)."
dont:
  - "Do not use more than one band on a screen."
  - "Do not put controls or a form in a band."
  - "Do not put a state (an error, a warning) in a band; it belongs on the page with its icon and word."
---

## When to use it

On an App's overview, where one figure matters more than the others: the month's forecast, a balance, how much of a plan is done. A list or a record's page has no band.

## Colours

The band is `band` (the accent's darkest step), a tile `band-tile` with the edge `band-edge`. Text is `band-ink`, labels `band-ink-muted`. The design system's tests check the contrast of both pairs.

## Accessibility

The band is a section with a name (`label`). A chart in it needs a text for screen readers or a link to the page where the same figures are a table.
