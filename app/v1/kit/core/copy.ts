// Copying a text, such as the sentence a person gives their agent. In Astro and
// plain HTML a button with `data-ds-copy="<text>"` copies it on a click and
// shows the word of `data-ds-copied` in its label for a moment; React calls
// `copyText` itself.

/** Copies the text to the clipboard; false when the browser refuses. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const done = document.execCommand("copy");
    area.remove();
    return done;
  }
}

/** How long the label says the text was copied. */
export const COPIED_MS = 2000;

let bound = false;

/** Copies on a click of any `[data-ds-copy]` in the document; binds once. */
export function bindCopy(): void {
  if (bound || typeof document === "undefined") return;
  bound = true;
  document.addEventListener("click", async (event) => {
    const button = (event.target as Element | null)?.closest<HTMLElement>("[data-ds-copy]");
    if (!button) return;
    const copied = await copyText(button.dataset.dsCopy ?? "");
    const label = button.querySelector(".ds-button__label");
    if (!copied || !label) return;
    const before = label.textContent;
    label.textContent = button.dataset.dsCopied ?? before;
    window.setTimeout(() => {
      label.textContent = before;
    }, COPIED_MS);
  });
}

/** The key under which a hidden "Getting started" is remembered in this browser. */
export function startKey(id: string): string {
  return `ds-start:${id}`;
}
