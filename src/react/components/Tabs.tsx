import { useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../utils/cx";
import { Icon } from "../icons/Icon";
import type { IconName } from "../icons/iconData";

export interface TabItem {
  value: string;
  label: ReactNode;
  icon?: IconName;
  disabled?: boolean;
  /** id of the panel this tab controls, for `aria-controls`. */
  panelId?: string;
}

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: TabItem[];
  /** Selected tab (controlled). */
  value?: string;
  /** Initially selected tab (uncontrolled). Defaults to the first tab. */
  defaultValue?: string;
  /** Called with the new tab's `value` when the user picks a tab. */
  onValueChange?: (value: string) => void;
}

/**
 * Switches between views of the same content. Renders the tab row only: show the
 * matching panel yourself based on the selected value. Arrow keys, Home and End move
 * between tabs.
 */
export function Tabs({ items, value, defaultValue, onValueChange, className, ...rest }: TabsProps) {
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.value);
  const selected = value ?? internal;
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  function select(next: string) {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const enabled = items.map((t, i) => (t.disabled ? -1 : i)).filter((i) => i >= 0);
    const pos = enabled.indexOf(index);
    let target: number | undefined;
    if (event.key === "ArrowRight") target = enabled[(pos + 1) % enabled.length];
    else if (event.key === "ArrowLeft") target = enabled[(pos - 1 + enabled.length) % enabled.length];
    else if (event.key === "Home") target = enabled[0];
    else if (event.key === "End") target = enabled[enabled.length - 1];
    if (target === undefined) return;
    event.preventDefault();
    refs.current[target]?.focus();
    select(items[target].value);
  }

  return (
    <div role="tablist" className={cx("nx-tabs", className)} {...rest}>
      {items.map((tab, i) => {
        const isSelected = tab.value === selected;
        return (
          <button
            key={tab.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            className="nx-tab"
            aria-selected={isSelected}
            aria-controls={tab.panelId}
            tabIndex={isSelected ? 0 : -1}
            disabled={tab.disabled}
            onClick={() => select(tab.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {tab.icon && <Icon name={tab.icon} />}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
