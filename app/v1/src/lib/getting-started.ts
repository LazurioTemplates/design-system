// "Getting started" on the viewer's first page: the steps of
// content/getting-started.json, each done once the brand no longer carries the
// example's value. The agent walks the person through the same steps after an
// adoption (docs/adoption.md, step 7).
import { createHash } from "node:crypto";
import type { StartStep } from "design-system";
import { brandName, logoSymbol } from "design-system/brand";
import { palette } from "design-system/tokens";
import brand from "../../../../brand/brand.json";
import brandProse from "../../../../brand/design.md?raw";
import source from "../../../../content/getting-started.json";
import { href, type Locale } from "./site";

type Words = { title: string; text: string; action?: string; prompt?: string };
type Entry = { id: string; page?: string; cs: Words; en: Words };

/** Whether each step is done, by the brand in this repository. */
export function doneSteps(): Record<string, boolean> {
  const example = source.example;
  const fonts = Object.values(brand.fonts).map((font) => font.family);
  const logo = createHash("sha256").update(logoSymbol.markup).digest("hex");
  return {
    name: brandName !== example.name,
    logo: logo !== example.logoMarkupSha256,
    colours: (palette.accent as Record<string, string>)["500"] !== example.accent,
    fonts: !example.fonts.every((family) => fonts.includes(family)),
    voice: brandName !== example.name && !brandProse.includes(example.name),
  };
}

function step(entry: Entry, locale: Locale, done?: boolean): StartStep {
  const words = entry[locale];
  return {
    id: entry.id,
    title: words.title,
    text: words.text,
    ...(done === undefined ? {} : { done }),
    ...(entry.page && words.action
      ? { action: { label: words.action, href: href(locale, entry.page) } }
      : {}),
    ...(words.prompt ? { prompt: words.prompt } : {}),
  };
}

export function startSteps(locale: Locale): StartStep[] {
  const done = doneSteps();
  return (source.steps as Entry[]).map((entry) => step(entry, locale, done[entry.id] ?? false));
}

export function workTips(locale: Locale): StartStep[] {
  return (source.work as Entry[]).map((entry) => step(entry, locale));
}
