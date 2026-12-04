import type { ReactNode } from "react";
import { messagesFor } from "../core/i18n";
import type { HeadingLevel, Locale } from "../core/types";
import { Icon } from "./Icon";

export type PageHeaderProps = {
  title: ReactNode;
  /** One line of state under the title ("9 open deals · 2 overdue"). */
  meta?: ReactNode;
  /** Shows the help button; called when it is pressed. */
  onHelp?: () => void;
  locale?: Locale;
  /** 1 by default; a page head shown inside another page (a sample) takes 2. */
  headingLevel?: 1 | HeadingLevel;
  /** At most one primary action, on the right. */
  actions?: ReactNode;
};

/** The head of a page in an App: the title, its help, a line of state, the action. */
export function PageHeader({
  title,
  meta,
  onHelp,
  locale,
  headingLevel = 1,
  actions,
}: PageHeaderProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <header className="ds-page-head">
      <div className="ds-page-head__text">
        <Heading className="ds-page-head__title">
          {title}
          {onHelp ? (
            <button
              type="button"
              className="ds-page-head__help"
              aria-label={messagesFor(locale).help}
              onClick={onHelp}
            >
              <Icon name="help-circle" />
            </button>
          ) : null}
        </Heading>
        {meta != null ? <p className="ds-page-head__meta">{meta}</p> : null}
      </div>
      {actions != null ? <div className="ds-page-head__actions">{actions}</div> : null}
    </header>
  );
}
