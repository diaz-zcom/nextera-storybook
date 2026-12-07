import type { Key, ReactNode, TableHTMLAttributes } from "react";
import { cx } from "../utils/cx";

export interface TableColumn<Row> {
  /** Unique id for the column. Also used to read `row[key]` when there is no `render`. */
  key: string;
  header: ReactNode;
  /** Custom cell content. */
  render?: (row: Row, index: number) => ReactNode;
  /** Bold identifier column, such as an order number. */
  isKey?: boolean;
}

export interface TableProps<Row> extends TableHTMLAttributes<HTMLTableElement> {
  columns: TableColumn<Row>[];
  rows: Row[];
  /** Stable key for each row. Defaults to the row index. */
  getRowKey?: (row: Row, index: number) => Key;
  /** Accessible caption, visually hidden. */
  caption?: ReactNode;
  /** Class for the scrolling `.nx-table-wrap` wrapper. */
  wrapperClassName?: string;
}

/**
 * Displays records such as prescriptions or appointments: a tinted header row, 56px
 * body rows and zebra striping. Scrolls sideways on narrow screens.
 */
export function Table<Row>({
  columns,
  rows,
  getRowKey,
  caption,
  wrapperClassName,
  className,
  ...rest
}: TableProps<Row>) {
  return (
    <div className={cx("nx-table-wrap", wrapperClassName)}>
      <table className={cx("nx-table", className)} {...rest}>
        {caption && <caption className="nx-visually-hidden">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col">
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={getRowKey ? getRowKey(row, i) : i}>
              {columns.map((c) => (
                <td key={c.key} className={c.isKey ? "nx-table__key" : undefined}>
                  {c.render ? c.render(row, i) : ((row as Record<string, ReactNode>)[c.key] ?? null)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
