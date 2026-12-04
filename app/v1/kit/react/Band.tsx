import type { ReactNode } from "react";
import { cx } from "../core/classes";

export type BandProps = {
  /** Names the band for screen readers ("Forecast"). */
  label: string;
  children: ReactNode;
  className?: string;
};

/** The deep band: the brand's one colour surface on a screen. */
export function Band({ label, children, className }: BandProps) {
  return (
    <section className={cx("ds-band", className)} aria-label={label}>
      {children}
    </section>
  );
}

export type BandStatProps = {
  label: ReactNode;
  value: ReactNode;
  /** A line under the value. */
  sub?: ReactNode;
  /** The figure of the band, larger; at most one per band. */
  lead?: boolean;
  /** A tile: a figure that follows the lead one. */
  tile?: boolean;
};

/** A figure in the band with its label. */
export function BandStat({ label, value, sub, lead, tile }: BandStatProps) {
  return (
    <div className={tile ? "ds-band__tile" : "ds-band__item"}>
      <p className="ds-band__label">{label}</p>
      <p className={lead ? "ds-band__figure" : "ds-band__value"}>{value}</p>
      {sub != null ? <p className="ds-band__sub">{sub}</p> : null}
    </div>
  );
}
