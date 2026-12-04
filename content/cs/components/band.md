---
title: "Tmavý pás"
description: "Jediná velká barevná plocha značky na obrazovce. Nese číslo, na kterém tam záleží nejvíc, a pár čísel, která po něm následují."
do:
  - "Dejte do pásu nejvýš jedno hlavní číslo (`lead`) a dvě nebo tři dlaždice (`tile`)."
  - "Pod číslo napište krátký řádek, co znamená („Zaplaceno celé“)."
  - "Graf v pásu kreslete barvami pásu (`band-data`, `band-data-plan`)."
dont:
  - "Nepoužívejte víc než jeden pás na obrazovce."
  - "Nedávejte do pásu ovládací prvky ani formulář."
  - "Nedávejte do pásu stav (chybu, varování); ten patří na stránku s ikonou a slovem."
---

## Kdy ho použít

Na přehledu aplikace, kde je jedno číslo důležitější než ostatní: forecast měsíce, zůstatek, plnění plánu. Na seznamech a v detailu záznamu pás nepatří.

## Barvy

Pás má barvu `band` (nejtmavší stupeň akcentu), dlaždice `band-tile` s hranou `band-edge`. Text je `band-ink`, popisky `band-ink-muted`. Kontrast obou dvojic hlídají testy design systému.

## Přístupnost

Pás je oddíl se jménem (`label`). Graf v pásu potřebuje text pro čtečku nebo odkaz na stránku, kde jsou tatáž čísla v tabulce.
