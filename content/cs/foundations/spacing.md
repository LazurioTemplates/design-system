---
title: "Rozestupy a tvary"
description: "Škála rozestupů po čtyřech pixelech, pět zaoblení podle toho, co věc je, a hloubka ve třech úrovních: zvednutý prvek, zvednutý kus a plovoucí vrstva."
do:
  - "Rozestupy berte jen ze škály `space-*`."
  - "Zaoblení volte podle druhu věci: na webu pilulka pro to, co se mačká nebo vyplňuje, v aplikaci zaoblený obdélník 10 px; 10 px pro karty."
  - "Stín ať roste s tím, jak vysoko věc leží: ovládací prvek, kus na jevišti, plovoucí vrstva."
dont:
  - "Nedávejte stín kartě nebo tabulce v toku stránky; má prstenec."
  - "Nemíchejte zaoblení: ikonové tlačítko je čtverec, ne kolečko."
  - "Nevymýšlejte mezistupně škály."
---

## Rozestupy

Škála roste po čtyřech až osmi pixelech do 32 a dál skoky (48, 64, 96, 128). Token nese hodnotu ve jméně: `space-24` je 24 pixelů, takže ho nemusíte dohledávat. Malé hodnoty patří dovnitř prvků, velké oddělují sekce.

## Tvar říká, co věc je

- **Pilulka** (`radius-pill`): na webu tlačítko, jednořádkové pole a výběr; všude přepínač, odznak a filtr.
- **md v aplikaci**: uvnitř `.ds-app` jsou tlačítka, jednořádková pole a výběry zaoblené obdélníky (`radius-md`), stejně jako v Lazuriu.
- **xs** (3 px): štítek dat, jediný hranatý ovládací tvar.
- **sm** (6 px): ikonové tlačítko, položka navigace.
- **md** (10 px): karta, dialog, upozornění, víceřádkové pole, tabulka.
- **lg** (16 px): velká ukázková plocha.

## Hloubka

Stín roste s tím, jak vysoko věc leží, ve třech úrovních:

- **Ovládací prvek** (`shadow-raised`): prvek nad svou plochou, třeba palec přepínače nebo vybraný segment.
- **Kus na jevišti** (`shadow-lifted`): bílý kus na šedé ploše, třeba karta ve sloupci boardu.
- **Plovoucí vrstva** (`shadow-float`): vrstva nad stránkou, nabídka, dialog a oznámení; pozadí za dialogem se rozmaže.

Hranu karty, tabulky a pásu kreslí prstenec (`shadow-ring`, 7 % inkoustu) místo šedé linky, tlačítka a pole mají prstenec ovládacího prvku (`shadow-control`), pevnější pod ukazatelem a při psaní. Stopa přepínače je zapuštěná (`shadow-inset`). Objekty v toku stránky stín nemají, jen svůj prstenec; zdůraznění je plocha o stupeň tmavší.
