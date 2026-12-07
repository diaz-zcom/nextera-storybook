import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** Current page, starting at 1. */
  page: number;
  /** Total number of pages. */
  pageCount: number;
  /** Called with the page the user picked. */
  onPageChange: (page: number) => void;
  /** Left-hand summary, such as "8/24 Appointments". Shown after the word "Showing". */
  summary?: ReactNode;
  /** Word before the summary. */
  summaryLabel?: ReactNode;
  /** Pages shown on each side of the current one before collapsing into "…". */
  siblingCount?: number;
  previousLabel?: ReactNode;
  nextLabel?: ReactNode;
}

type PageEntry = number | "gap-start" | "gap-end";

function pageRange(page: number, count: number, siblings: number): PageEntry[] {
  const total = siblings * 2 + 5; // first, last, current, 2 gaps
  if (count <= total) return Array.from({ length: count }, (_, i) => i + 1);
  const start = Math.max(2, page - siblings);
  const end = Math.min(count - 1, page + siblings);
  const showStartGap = start > 3;
  const showEndGap = end < count - 2;
  const middle: PageEntry[] = [];
  const from = showStartGap ? start : 2;
  const to = showEndGap ? end : count - 1;
  for (let p = from; p <= to; p++) middle.push(p);
  // Keep the row a steady length near the edges.
  if (!showStartGap) for (let p = to + 1; middle.length < siblings * 2 + 2 && p < count; p++) middle.push(p);
  if (!showEndGap) for (let p = from - 1; middle.length < siblings * 2 + 2 && p > 1; p--) middle.unshift(p);
  return [1, ...(showStartGap ? ["gap-start" as const] : []), ...middle, ...(showEndGap ? ["gap-end" as const] : []), count];
}

const gapStyle: CSSProperties = { borderColor: "transparent", cursor: "default" };

/** Moves between pages of a table (Figma: Table Footer). Place it directly under the table. */
export function Pagination({
  page,
  pageCount,
  onPageChange,
  summary,
  summaryLabel = "Showing",
  siblingCount = 1,
  previousLabel = "Previous",
  nextLabel = "Next",
  className,
  "aria-label": ariaLabel = "Pagination",
  ...rest
}: PaginationProps) {
  const pages = pageRange(page, Math.max(1, pageCount), siblingCount);
  return (
    <nav className={cx("nx-pagination", className)} aria-label={ariaLabel} {...rest}>
      {summary !== undefined ? (
        <p className="nx-pagination__summary">
          <span>{summaryLabel}</span>
          <strong>{summary}</strong>
        </p>
      ) : (
        <span />
      )}
      <div className="nx-pagination__controls">
        <button
          type="button"
          className="nx-pagination__step"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          {previousLabel}
        </button>
        <ol className="nx-pagination__pages">
          {pages.map((p) =>
            typeof p === "number" ? (
              <li key={p}>
                <button
                  type="button"
                  className="nx-page"
                  aria-current={p === page ? "page" : undefined}
                  aria-label={`Page ${p}`}
                  onClick={() => onPageChange(p)}
                >
                  {p}
                </button>
              </li>
            ) : (
              <li key={p} aria-hidden="true">
                <span className="nx-page" style={gapStyle}>
                  …
                </span>
              </li>
            )
          )}
        </ol>
        <button
          type="button"
          className="nx-pagination__step"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
        >
          {nextLabel}
        </button>
      </div>
    </nav>
  );
}
