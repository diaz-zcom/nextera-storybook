import { forwardRef, useState, type ChangeEvent, type TextareaHTMLAttributes } from "react";
import { Field, type FieldBaseProps } from "./Field";
import { cx } from "../utils/cx";

export interface TextareaProps extends FieldBaseProps, TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Show the `0/500` character counter. On by default when `maxLength` is set. */
  showCount?: boolean;
}

/** Multi-line input for notes and free text (Figma: Large Text Field). */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    label,
    helperText,
    error,
    wide,
    wrapperClassName,
    showCount,
    id,
    disabled,
    className,
    maxLength,
    value,
    defaultValue,
    onChange,
    ...rest
  },
  ref
) {
  const [uncontrolledLength, setUncontrolledLength] = useState(String(defaultValue ?? "").length);
  const length = value !== undefined ? String(value).length : uncontrolledLength;
  const countVisible = showCount ?? maxLength !== undefined;

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    if (value === undefined) setUncontrolledLength(event.target.value.length);
    onChange?.(event);
  }

  return (
    <Field
      id={id}
      label={label}
      helperText={helperText}
      error={error}
      wide={wide}
      disabled={disabled}
      multiline
      wrapperClassName={wrapperClassName}
      footer={
        countVisible ? (
          <span className="nx-field__count" aria-live="polite">
            {maxLength !== undefined ? `${length}/${maxLength}` : length}
          </span>
        ) : undefined
      }
    >
      {({ inputId, helperId, invalid }) => (
        <textarea
          ref={ref}
          id={inputId}
          className={cx("nx-field__input", className)}
          disabled={disabled}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          aria-invalid={invalid || undefined}
          aria-describedby={helperId}
          {...rest}
        />
      )}
    </Field>
  );
});
