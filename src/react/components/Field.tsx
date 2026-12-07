import { useId, type ReactNode } from "react";
import { cx } from "../utils/cx";
import { Icon } from "../icons/Icon";

/** Props shared by TextField, Select and Textarea. */
export interface FieldBaseProps {
  /** Visible label above the control. */
  label: ReactNode;
  /** Hint under the control, shown with an `info` icon. */
  helperText?: ReactNode;
  /**
   * Puts the field in its error state. Pass a message to show it in place of the helper
   * text (with an `alert` icon), or `true` to only turn the field red.
   */
  error?: boolean | ReactNode;
  /** Fill the container instead of the default 360px maximum width. */
  wide?: boolean;
  /** Class for the outer `.nx-field` wrapper. */
  wrapperClassName?: string;
}

interface FieldProps extends FieldBaseProps {
  id?: string;
  disabled?: boolean;
  multiline?: boolean;
  footer?: ReactNode;
  children: (ids: { inputId: string; helperId?: string; invalid: boolean }) => ReactNode;
}

/** Internal layout shared by the field components. */
export function Field({
  id,
  label,
  helperText,
  error,
  wide,
  disabled,
  multiline,
  footer,
  wrapperClassName,
  children,
}: FieldProps) {
  const autoId = useId();
  const inputId = id ?? `nx-field-${autoId}`;
  const invalid = Boolean(error);
  const message = typeof error === "boolean" || error == null ? helperText : error;
  const helperId = message ? `${inputId}-helper` : undefined;

  return (
    <div
      className={cx(
        "nx-field",
        wide && "nx-field--wide",
        invalid && "nx-field--error",
        disabled && "nx-field--disabled",
        wrapperClassName
      )}
    >
      <label className="nx-field__label" htmlFor={inputId}>
        {label}
      </label>
      <div className="nx-field__body">
        <div className={cx("nx-field__control", multiline && "nx-field__control--multiline")}>
          {children({ inputId, helperId, invalid })}
        </div>
        {(message || footer) && (
          <div className="nx-field__footer">
            {message && (
              <p className="nx-field__helper" id={helperId}>
                <Icon name={invalid ? "alert" : "info"} size="sm" />
                {message}
              </p>
            )}
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
