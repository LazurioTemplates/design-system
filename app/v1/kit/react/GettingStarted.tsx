import { type MouseEvent, type ReactNode, useEffect, useState } from "react";
import { COPIED_MS, copyText, startKey } from "../core/copy";
import { messagesFor } from "../core/i18n";
import type { HeadingLevel, Locale, StartStep } from "../core/types";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { Meter } from "./Meter";

export type GettingStartedProps = {
  /** Names the list in this browser's memory, so "Hide" lasts. */
  id: string;
  title: ReactNode;
  steps: StartStep[];
  locale?: Locale;
  /** 2 by default; the steps take the level under it. */
  headingLevel?: HeadingLevel;
};

/**
 * The steps that make a module the Organization's own, until they are all
 * done or the person hides them. Nothing renders once every step is done.
 */
export function GettingStarted({
  id,
  title,
  steps,
  locale,
  headingLevel = 2,
}: GettingStartedProps) {
  const words = messagesFor(locale).start;
  const [hidden, setHidden] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  useEffect(() => {
    try {
      if (localStorage.getItem(startKey(id)) === "hidden") setHidden(true);
    } catch {}
  }, [id]);
  const done = steps.filter((step) => step.done).length;
  if (hidden || steps.length === 0 || done === steps.length) return null;
  const Heading = `h${headingLevel}` as const;
  const StepHeading = `h${Math.min(headingLevel + 1, 4) as HeadingLevel}` as const;
  const hide = () => {
    try {
      localStorage.setItem(startKey(id), "hidden");
    } catch {}
    setHidden(true);
  };
  const copy = (step: StartStep) => async (event: MouseEvent) => {
    event.preventDefault();
    if (!step.prompt || !(await copyText(step.prompt))) return;
    setCopied(step.id);
    window.setTimeout(() => setCopied((now) => (now === step.id ? null : now)), COPIED_MS);
  };
  return (
    <section className="ds-start" data-ds-start={id} aria-labelledby={`${id}-title`}>
      <div className="ds-start__head">
        <Heading className="ds-start__title" id={`${id}-title`}>
          {title}
        </Heading>
        <Meter
          value={(done / steps.length) * 100}
          label={words.progress}
          text={`${done} ${words.of} ${steps.length}`}
        />
        <Button size="sm" variant="quiet" data-ds-start-hide="" onClick={hide}>
          {words.hide}
        </Button>
      </div>
      <ol className="ds-start__steps">
        {steps.map((step) => (
          <li key={step.id} className="ds-start__step" data-done={step.done ? "" : undefined}>
            <span className="ds-start__check" aria-hidden="true">
              {step.done ? <Icon name="check" size="sm" /> : null}
            </span>
            <StepHeading className="ds-start__step-title">
              <span className="ds-visually-hidden">{`${step.done ? words.done : words.todo}: `}</span>
              {step.title}
            </StepHeading>
            <p className="ds-start__text">{step.text}</p>
            {step.action || step.prompt ? (
              <div className="ds-start__actions">
                {step.action ? (
                  <Button size="sm" href={step.action.href}>
                    {step.action.label}
                  </Button>
                ) : null}
                {step.prompt ? (
                  <Button
                    size="sm"
                    icon="copy"
                    className="ds-start__prompt"
                    data-ds-copy={step.prompt}
                    data-ds-copied={words.copied}
                    onClick={copy(step)}
                  >
                    {copied === step.id ? words.copied : words.prompt}
                  </Button>
                ) : null}
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
