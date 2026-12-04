---
title: "Space and shape"
description: "A space scale in steps of four pixels, five radii by what a thing is, and depth in three levels: a raised control, a lifted piece and a floating layer."
do:
  - "Take space only from the `space-*` scale."
  - "Choose the radius by the kind of thing: on a website a pill for what you press or fill, in an App a 10 px rounded rectangle; 10 px for cards."
  - "Let the shadow grow with how high a thing lies: raised, lifted, floating."
dont:
  - "Do not give a shadow to a card or table in the page flow; it has a ring."
  - "Do not mix radii: the icon button is a square, not a circle."
  - "Do not invent steps between the scale's values."
---

## Space

The scale grows by four to eight pixels up to 32, then in jumps (48, 64, 96, 128). A token carries its value in its name: `space-24` is 24 pixels, so you never look it up. Small values belong inside elements, large ones separate sections.

## The shape says what a thing is

- **Pill** (`radius-pill`): on a website the button, single-line field and select; everywhere the switch, badge and filter chip.
- **md in an App**: inside `.ds-app` buttons, single-line fields and selects are rounded rectangles (`radius-md`), as in Lazurio.
- **xs** (3 px): the data tag, the only square control shape.
- **sm** (6 px): icon button, navigation item.
- **md** (10 px): card, dialog, alert, multi-line field, table.
- **lg** (16 px): a large showcase surface.

## Depth

The shadow grows with how high a thing lies, in three levels:

- **Raised** (`shadow-raised`): a control above its surface, such as a switch's thumb or the chosen segment.
- **Lifted** (`shadow-lifted`): a white piece on a grey stage, such as a card on a board's column.
- **Floating** (`shadow-float`): the layer above the page, a menu, a dialog and a toast; the backdrop behind a dialog is blurred.

The edge of a card, a table and a band is a ring (`shadow-ring`, 7 % of the ink) instead of a grey line, and buttons and fields have the control's ring (`shadow-control`), firmer on hover and while typing. A switch's track is sunken (`shadow-inset`). Objects in the page flow have no shadow, only their ring; emphasis is a surface one step darker.
