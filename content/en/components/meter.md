---
title: "Meter"
description: "A share of a whole in the data colour: a stage's probability, a conversion, how much of a plan is paid. A number always stands beside it."
do:
  - "Write the number or what it means beside the meter (\"3 won of 5\")."
  - "Name what the meter measures (`label`) for screen readers."
  - "Use `block` for the whole width of a card."
dont:
  - "Do not use a meter for loading progress; that is a loading state."
  - "Do not colour a meter with a signal colour by its value."
  - "Do not show a meter without its number where the exact value matters."
---

## Colours

The filled part is `data`, the track `data-soft`. Both follow the accent's ramp in the dark theme.

## Accessibility

The track is hidden from screen readers; a screen reader reads the meter's name and its value.
