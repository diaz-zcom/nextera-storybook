import { forwardRef, type SVGProps } from "react";
import { cx } from "../utils/cx";
import { iconData, type IconName } from "./iconData";

export type IconSize = "sm" | "md" | "lg";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "ref" | "children"> {
  /** Icon to draw. The full list is in `icons/icons.json`. */
  name: IconName;
  /** `sm` 16px (helper text, small buttons), `md` 20px (default), `lg` 24px (search bar). */
  size?: IconSize;
  /**
   * Accessible name. Leave it out for decorative icons next to visible text (the icon is
   * then hidden from screen readers). Set it when the icon is the only content.
   */
  title?: string;
}

/**
 * A NextEra line icon on a 20px grid. It takes the text color of its parent, so set
 * `color` on a surrounding element to recolor it.
 */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size = "md", title, className, ...rest },
  ref
) {
  const markup = iconData[name];
  const a11y = title
    ? { role: "img", "aria-label": title }
    : { "aria-hidden": true as const, focusable: "false" as const };
  return (
    <svg
      ref={ref}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cx("nx-icon", size === "sm" && "nx-icon--sm", size === "lg" && "nx-icon--lg", className)}
      {...a11y}
      {...rest}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
});
