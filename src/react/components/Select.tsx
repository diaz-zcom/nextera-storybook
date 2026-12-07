import { forwardRef, type SelectHTMLAttributes } from "react";
import { Field, type FieldBaseProps } from "./Field";
import { Icon } from "../icons/Icon";
import { cx } from "../utils/cx";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends FieldBaseProps,
    Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  /** Options to list. You can pass `<option>` children instead. */
  options?: SelectOption[];
  /** Shown as a first, unselectable option while nothing is chosen. */
  placeholder?: string;
}

/** Native select styled as a NextEra field, with the `arrow-down` icon. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    label,
    helperText,
    error,
    wide,
    wrapperClassName,
    options,
    placeholder,
    id,
    disabled,
    className,
    children,
    defaultValue,
    value,
    ...rest
  },
  ref
) {
  const useEmptyDefault = placeholder !== undefined && value === undefined && defaultValue === undefined;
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
          <select
            ref={ref}
            id={inputId}
            className={cx("nx-field__input", className)}
            disabled={disabled}
            aria-invalid={invalid || undefined}
            aria-describedby={helperId}
            value={value}
            defaultValue={useEmptyDefault ? "" : defaultValue}
            {...rest}
          >
            {placeholder !== undefined && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options?.map((o) => (
              <option key={o.value} value={o.value} disabled={o.disabled}>
                {o.label}
              </option>
            ))}
            {children}
          </select>
          <Icon name="arrow-down" />
        </>
      )}
    </Field>
  );
});
