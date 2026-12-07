import { forwardRef, type InputHTMLAttributes } from "react";
import { Field, type FieldBaseProps } from "./Field";
import { cx } from "../utils/cx";
import { Icon } from "../icons/Icon";
import type { IconName } from "../icons/iconData";

export interface TextFieldProps
  extends FieldBaseProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Optional icon at the end of the control. */
  trailingIcon?: IconName;
}

/** Single-line input with a label, optional trailing icon and helper text. */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, helperText, error, wide, wrapperClassName, trailingIcon, id, disabled, className, ...rest },
  ref
) {
  return (
    <Field
      id={id}
      label={label}
      helperText={helperText}
      error={error}
      wide={wide}
      disabled={disabled}
      wrapperClassName={wrapperClassName}
    >
      {({ inputId, helperId, invalid }) => (
        <>
          <input
            ref={ref}
            id={inputId}
            className={cx("nx-field__input", className)}
            disabled={disabled}
            aria-invalid={invalid || undefined}
            aria-describedby={helperId}
            {...rest}
          />
          {trailingIcon && <Icon name={trailingIcon} />}
        </>
      )}
    </Field>
  );
});
