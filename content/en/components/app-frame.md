---
title: "App frame"
description: "An App looks like Lazurio: a grey column with the module's stone, a search and the navigation, and beside it the page with a title, a line of state and one action."
do:
  - "Wrap the whole App in `.ds-app`; the components inside take the App's density."
  - "Show the module's stone, its name and the Organization in the column."
  - "Put one line of state under the title (\"9 open deals · 2 payments overdue\")."
  - "Keep one primary action on a page, on the right of its head."
dont:
  - "Do not use `.ds-app` on a website; a website keeps the larger type and the pills."
  - "Do not put a small label above the title or a breadcrumb on a list page."
  - "Do not write an explaining paragraph under the title; the explanation belongs behind the question mark."
  - "Do not add a search to the column that searches nothing."
---

## Parts

- **The column** (`.ds-app__side`): one step darker than the page, with a hairline. At the top the module's mark (`.ds-app__mark`, the image `.ds-app__mark-image`, the name `.ds-app__name`, the Organization `.ds-app__org`), under it the search (`.ds-app__search`) and the navigation (`Nav`). At the bottom (`.ds-app__foot`) the person may sit.
- **The page** (`.ds-app__main`): the content on the page colour, white cards and tables on it.
- **The page head** (`PageHeader`): the title, the help's question mark, one line of state and the action.
- **A section's head** (`.ds-section-head`): the section's title and, on the right, its filters or a link to the whole list.

## The App's density

Inside `.ds-app` controls are 32 px high, text is 13.5 px, and buttons and fields are rounded rectangles (`radius-md`), as in Lazurio. Outside `.ds-app` the website's sizes and the pills stay.

## On a phone

Below 1024 px the column becomes a bar above the page and the navigation scrolls sideways. An App with a longer navigation may fold it behind a Menu button.

## Accessibility

The navigation has a name (`label`). The help's question mark is a button named "Help"; the stone's image is decoration with an empty `alt`, the module's name is the text beside it.
