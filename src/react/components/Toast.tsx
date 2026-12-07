import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";
import { Icon } from "../icons/Icon";
import type { IconName } from "../icons/iconData";

export type ToastVariant = "success" | "error" | "info" | "neutral";

const defaultIcon: Record<ToastVariant, IconName> = {
  success: "single-tick",
  error: "alert",
  info: "info",
  neutral: "info",
};

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** `success` for completed actions, `error` for failures, `info` for tips, `neutral` for general notices. */
  variant?: ToastVariant;
  /** First line, in bold. */
  title: ReactNode;
  /** Optional second line. */
  message?: ReactNode;
  /** Override the leading icon. */
  icon?: IconName;
  /** Shows a close button that calls this. */
  onClose?: () => void;
  /** Label for the close button, for screen readers. */
  closeLabel?: string;
  /** A recovery action, such as `<Button variant="ghost" size="sm" critical>`. Replaces the close button. */
  action?: ReactNode;
}

/**
 * A short message confirming an action or reporting a problem. Error toasts use
 * `role="alert"`; the others use `role="status"`. Showing, stacking and timing out
 * toasts is up to your app.
 */
export function Toast({
  variant = "success",
  title,
  message,
  icon,
  onClose,
  closeLabel = "Dismiss",
  action,
  className,
  ...rest
}: ToastProps) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cx("nx-toast", `nx-toast--${variant}`, className)}
      {...rest}
    >
      <Icon name={icon ?? defaultIcon[variant]} className="nx-toast__icon" />
      <div className="nx-toast__content">
        <p className="nx-toast__title">{title}</p>
        {message && <p className="nx-toast__message">{message}</p>}
      </div>
      {action ? (
        <div className="nx-toast__action">{action}</div>
      ) : (
        onClose && (
          <button type="button" className="nx-toast__close" aria-label={closeLabel} onClick={onClose}>
            <Icon name="close" />
          </button>
        )
      )}
    </div>
  );
}
