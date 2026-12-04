import { cx } from "../core/classes";

export type MeterProps = {
  /** The share, 0 to 100. */
  value: number;
  /** What the meter measures, for screen readers ("Pravděpodobnost"). */
  label: string;
  /** The number printed beside it; "<value> %" by default, false for none. */
  text?: string | false;
  /** Fill the width of its container. */
  block?: boolean;
  className?: string;
};

/** A share of a whole in the data colour, always with its number. */
export function Meter({ value, label, text, block, className }: MeterProps) {
  const share = Math.max(0, Math.min(100, value));
  const shown = text === false ? null : (text ?? `${Math.round(share)} %`);
  return (
    <span className={cx("ds-meter", block && "ds-meter--block", className)}>
      <span className="ds-meter__track" aria-hidden="true">
        <span className="ds-meter__fill" style={{ width: `${share}%` }} />
      </span>
      <span className="ds-visually-hidden">{`${label}: `}</span>
      {shown ?? <span className="ds-visually-hidden">{`${Math.round(share)} %`}</span>}
    </span>
  );
}
