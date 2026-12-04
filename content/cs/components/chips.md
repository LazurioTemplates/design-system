---
title: "Filtry"
description: "Pilulky zúží seznam na jednu hodnotu najednou (všichni, nebo jeden obchodník). Segmentový přepínač střídá dva až čtyři pohledy na tentýž seznam."
do:
  - "První pilulkou nabídněte všechno („Všichni“, „Všechny“)."
  - "Skupinu pilulek dejte do `fieldset` se skrytou `legend`."
  - "Když má každý filtr vlastní adresu, použijte odkazy s `aria-current`."
  - "Pro pohledy (Board, Seznam) použijte `Tabs` s `variant=\"segmented\"`."
dont:
  - "Nedávejte víc než asi šest pilulek; víc patří do výběru."
  - "Nepoužívejte pilulky pro akce; akce je tlačítko."
  - "Nemíchejte v jedné skupině filtr a pohled."
---

## Vybraná pilulka

Vybraná pilulka má barvu hlavní akce (`action`), ostatní jsou obrysové. Tlačítko nese `aria-pressed`, odkaz `aria-current="page"`.

## Segmentový přepínač

Malá zapuštěná dráha, vybraný segment je bílý se stínem ovládacího prvku. Mění jen pohled na tatáž data, nikdy jejich výběr.
