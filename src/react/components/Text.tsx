import type { ElementType, HTMLAttributes } from "react";
import { cx } from "../utils/cx";

/** Every Figma text style, mapped to its `.nx-*` class in `css/typography.css`. */
export const textVariants = {
  "title-t1": "nx-title-t1",
  "title-t2": "nx-title-t2",
  "heading-h1": "nx-heading-h1",
  "heading-h2": "nx-heading-h2",
  "heading-h3": "nx-heading-h3",
  "heading-h4": "nx-heading-h4",
  "heading-h5": "nx-heading-h5",
  "subheading-sh1": "nx-subheading-sh1",
  "subheading-sh2": "nx-subheading-sh2",
  "body-b1": "nx-body-b1",
  "body-b2": "nx-body-b2",
  "body-b3": "nx-body-b3",
  "body-highlight": "nx-body-highlight",
  "button-1": "nx-button-1",
  "button-2": "nx-button-2",
} as const;

export type TextVariant = keyof typeof textVariants;

const defaultElement: Partial<Record<TextVariant, ElementType>> = {
  "title-t1": "h1",
  "title-t2": "h1",
  "heading-h1": "h1",
  "heading-h2": "h2",
  "heading-h3": "h3",
  "heading-h4": "h4",
  "heading-h5": "h5",
};

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Figma text style. */
  variant?: TextVariant;
  /** Element to render. Defaults to a heading for title/heading styles and `p` otherwise. */
  as?: ElementType;
}

/**
 * Applies a NextEra text style. Pick the element for meaning (`as="h2"`) and the
 * variant for looks, so heading levels stay correct.
 */
export function Text({ variant = "body-b2", as, className, ...rest }: TextProps) {
  const Component = as ?? defaultElement[variant] ?? "p";
  return <Component className={cx(textVariants[variant], className)} {...rest} />;
}
