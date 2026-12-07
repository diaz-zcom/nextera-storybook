import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes } from "react";
import { cx } from "../utils/cx";
import { Icon } from "../icons/Icon";
import type { IconName } from "../icons/iconData";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Optional leading icon. */
  icon?: IconName;
}

/** A small selectable label for quick filters and search suggestions. */
export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { icon, className, type = "button", children, ...rest },
  ref
) {
  return (
    <button ref={ref} type={type} className={cx("nx-chip", className)} {...rest}>
      {icon && <Icon name={icon} size="sm" />}
      {children}
    </button>
  );
});

export type ChipGroupProps = HTMLAttributes<HTMLDivElement>;

/** Lays out chips in a wrapping row with the system spacing. */
export function ChipGroup({ className, ...rest }: ChipGroupProps) {
  return <div className={cx("nx-chip-group", className)} {...rest} />;
}
