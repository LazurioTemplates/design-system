---
title: "Filter chips"
description: "Chips narrow a list to one value at a time (everyone, or one salesperson). A segmented control switches between two to four views of the same list."
do:
  - "Offer everything with the first chip (\"Everyone\", \"All\")."
  - "Put a group of chips in a `fieldset` with a hidden `legend`."
  - "When each filter has an address of its own, use links with `aria-current`."
  - "For views (Board, List) use `Tabs` with `variant=\"segmented\"`."
dont:
  - "Do not offer more than about six chips; more belong in a select."
  - "Do not use chips for actions; an action is a button."
  - "Do not mix a filter and a view in one group."
---

## The chosen chip

The chosen chip has the primary action's colour (`action`); the others are outlined. A button carries `aria-pressed`, a link `aria-current="page"`.

## Segmented control

A small inset track; the chosen segment is white with a control's shadow. It changes only the view of the same data, never which data.
