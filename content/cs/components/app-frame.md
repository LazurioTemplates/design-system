---
title: "Rám aplikace"
description: "Aplikace vypadá jako Lazurio: šedý sloupec s kamínkem modulu, hledáním a navigací, vedle něj stránka s nadpisem, řádkem stavu a jednou akcí."
do:
  - "Obalte celou aplikaci do `.ds-app`; komponenty uvnitř dostanou hustotu aplikace."
  - "Ve sloupci ukažte kamínek modulu, jeho název a Organizaci."
  - "Pod nadpis dejte jeden řádek stavu („9 otevřených případů · 2 platby po splatnosti“)."
  - "Na stránce nechte jednu hlavní akci, vpravo v hlavičce."
dont:
  - "Nepoužívejte `.ds-app` na webu; web má větší písmo a pilulky."
  - "Nedávejte nad nadpis drobný štítek ani drobečkovou navigaci na stránku seznamu."
  - "Nepište pod nadpis vysvětlující odstavec; vysvětlení patří za otazník."
  - "Nepřidávejte do sloupce hledání, které nic nehledá."
---

## Části

- **Sloupec** (`.ds-app__side`): o stupeň tmavší než stránka, s vlasovou linkou. Nahoře značka modulu (`.ds-app__mark`, obrázek `.ds-app__mark-image`, název `.ds-app__name`, Organizace `.ds-app__org`), pod ní hledání (`.ds-app__search`) a navigace (`Nav`). Dole (`.ds-app__foot`) může být uživatel.
- **Stránka** (`.ds-app__main`): obsah na barvě stránky, bílé karty a tabulky na ní.
- **Hlavička stránky** (`PageHeader`): nadpis, otazník nápovědy, jeden řádek stavu a akce.
- **Hlavička oddílu** (`.ds-section-head`): nadpis oddílu a vpravo jeho filtry nebo odkaz na celý seznam.

## Hustota aplikace

Uvnitř `.ds-app` mají ovládací prvky výšku 32 px, text 13,5 px a tlačítka i pole jsou zaoblené obdélníky (`radius-md`), stejně jako v Lazuriu. Mimo `.ds-app` zůstávají velikosti webu a pilulky.

## Na telefonu

Pod 1024 px se sloupec stane lištou nad stránkou a navigace se posouvá do strany. Aplikace s delší navigací ji může schovat za tlačítko Menu.

## Přístupnost

Navigace má jméno (`label`). Otazník nápovědy je tlačítko se jménem „Nápověda“; obrázek kamínku je ozdoba s prázdným `alt`, název modulu je text vedle něj.
