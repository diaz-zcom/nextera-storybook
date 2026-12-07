import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cx } from "../utils/cx";
import { Icon } from "../icons/Icon";
import type { IconName } from "../icons/iconData";

export type ButtonVariant = "fill" | "outline" | "ghost";
export type ButtonSize = "xl" | "lg" | "md" | "sm";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `fill` for the one main action per view, `outline` for secondary, `ghost` for low emphasis. */
  variant?: ButtonVariant;
  /** Height: `xl` 56, `lg` 48, `md` 40 (default), `sm` 32. */
  size?: ButtonSize;
  /** Optional leading icon. */
  icon?: IconName;
  /** Stretch to the full width of the container. */
  block?: boolean;
  /** Red text, for ghost buttons inside error toasts ("Send crash report"). */
  critical?: boolean;
}

/** Triggers an action. All states (hover, pressed, focus, disabled) come from the CSS. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "fill", size = "md", icon, block, critical, className, type = "button", children, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        "nx-btn",
        `nx-btn--${variant}`,
        `nx-btn--${size}`,
        block && "nx-btn--block",
        critical && "nx-btn--critical",
        className
      )}
      {...rest}
    >
      {icon && <Icon name={icon} size={size === "sm" ? "sm" : "md"} />}
      {children}
    </button>
  );
});
