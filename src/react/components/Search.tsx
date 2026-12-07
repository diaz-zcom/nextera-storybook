import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type LiHTMLAttributes,
  type ReactNode,
} from "react";
import { cx } from "../utils/cx";
import { Icon } from "../icons/Icon";
import type { IconName } from "../icons/iconData";

export interface SearchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type" | "onChange"> {
  /** 398px mobile version with smaller input text. Default is the 880px web version. */
  mobile?: boolean;
  /** Called with the new text on every keystroke. */
  onValueChange?: (value: string) => void;
  /** Raw change handler, if you need the event. */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /** Called when the user presses the clear button. The field is emptied for you when uncontrolled. */
  onClear?: () => void;
  /** Shows the filter button and calls this when it is pressed. */
  onFilterClick?: () => void;
  /** Suggestions panel shown under the bar, usually a `<SearchPanel>`. */
  panel?: ReactNode;
  /** Accessible name for the input. Defaults to "Search". */
  "aria-label"?: string;
  /** Class for the outer `.nx-search` wrapper. */
  wrapperClassName?: string;
}

/**
 * A floating search bar for finding patients, doctors or appointments. A clear button
 * appears once there is text. Pass `panel` to show suggestions beneath it.
 */
export const Search = forwardRef<HTMLInputElement, SearchProps>(function Search(
  {
    mobile,
    value,
    defaultValue,
    onValueChange,
    onChange,
    onClear,
    onFilterClick,
    panel,
    placeholder = "Search for patients, doctors and appointments",
    "aria-label": ariaLabel = "Search",
    wrapperClassName,
    className,
    ...rest
  },
  ref
) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);
  const [internal, setInternal] = useState(String(defaultValue ?? ""));
  const current = value !== undefined ? String(value) : internal;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (value === undefined) setInternal(event.target.value);
    onChange?.(event);
    onValueChange?.(event.target.value);
  }

  function clear() {
    if (value === undefined) setInternal("");
    onValueChange?.("");
    onClear?.();
    inputRef.current?.focus();
  }

  return (
    <div className={cx("nx-search", mobile && "nx-search--mobile", wrapperClassName)}>
      <div className="nx-search__bar">
        <Icon name="search" size="lg" />
        <input
          ref={inputRef}
          type="search"
          className={cx("nx-search__input", className)}
          placeholder={placeholder}
          aria-label={ariaLabel}
          value={current}
          onChange={handleChange}
          {...rest}
        />
        {(current || onFilterClick) && (
          <div className="nx-search__actions">
            {current && (
              <button type="button" className="nx-search__action" aria-label="Clear search" onClick={clear}>
                <Icon name="close-circle" size="lg" />
              </button>
            )}
            {onFilterClick && (
              <button type="button" className="nx-search__action" aria-label="Filters" onClick={onFilterClick}>
                <Icon name="filter" size="lg" />
              </button>
            )}
          </div>
        )}
      </div>
      {panel}
    </div>
  );
});

export type SearchPanelProps = HTMLAttributes<HTMLDivElement>;

/** The suggestions dropdown under a Search bar. Holds one or more `SearchSection`s. */
export function SearchPanel({ className, ...rest }: SearchPanelProps) {
  return <div className={cx("nx-search__panel", className)} {...rest} />;
}

export interface SearchSectionProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  /** Shows a "Clear all" button in the section header. */
  onClear?: () => void;
  clearLabel?: string;
}

/** A titled group inside a SearchPanel: put a `ChipGroup` or a `SearchList` in it. */
export function SearchSection({ title, onClear, clearLabel = "Clear all", className, children, ...rest }: SearchSectionProps) {
  const heading = <p className="nx-search__section-title">{title}</p>;
  return (
    <div className={cx("nx-search__section", className)} {...rest}>
      {onClear ? (
        <div className="nx-search__section-head">
          {heading}
          <button type="button" className="nx-search__clear" onClick={onClear}>
            {clearLabel}
          </button>
        </div>
      ) : (
        heading
      )}
      {children}
    </div>
  );
}

export type SearchListProps = HTMLAttributes<HTMLUListElement>;

/** A list of `SearchItem`s, such as recent searches. */
export function SearchList({ className, ...rest }: SearchListProps) {
  return <ul className={cx("nx-search__list", className)} {...rest} />;
}

export interface SearchItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Leading icon. Defaults to `clock` (recent search). */
  icon?: IconName;
}

/** One row in a SearchList. */
export function SearchItem({ icon = "clock", className, children, ...rest }: SearchItemProps) {
  return (
    <li className={cx("nx-search__item", className)} {...rest}>
      <Icon name={icon} />
      {children}
    </li>
  );
}
