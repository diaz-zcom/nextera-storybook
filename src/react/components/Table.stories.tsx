import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Table, type TableColumn } from "./Table";
import { Pagination } from "./Pagination";
import { Button } from "./Button";

interface Order {
  id: string;
  date: string;
  medication: string;
  dosage: string;
}

const orders: Order[] = [
  { id: "ORD-2025-001", date: "2025-10-11", medication: "Amoxicillin 500 mg", dosage: "1 Capsule" },
  { id: "ORD-2025-002", date: "2025-10-11", medication: "Loratadine 10 mg", dosage: "1 Tablet" },
  { id: "ORD-2025-003", date: "2025-10-12", medication: "Ibuprofen 400 mg", dosage: "1 Tablet" },
  { id: "ORD-2025-004", date: "2025-10-14", medication: "Metformin 850 mg", dosage: "1 Tablet" },
  { id: "ORD-2025-005", date: "2025-10-15", medication: "Omeprazole 20 mg", dosage: "1 Capsule" },
  { id: "ORD-2025-006", date: "2025-10-18", medication: "Atorvastatin 20 mg", dosage: "1 Tablet" },
];

const columns: TableColumn<Order>[] = [
  { key: "id", header: "#Id", isKey: true },
  { key: "date", header: "Date" },
  { key: "medication", header: "Medication" },
  { key: "dosage", header: "Dosage" },
];

const meta = {
  title: "Components/Table",
  component: Table<Order>,
  args: { columns, rows: orders, getRowKey: (row: Order) => row.id, caption: "Prescription orders" },
} satisfies Meta<typeof Table<Order>>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Body rows only (the header row is excluded). */
function bodyRows(table: HTMLElement) {
  return [...table.querySelectorAll("tbody tr")] as HTMLTableRowElement[];
}

export const Default: Story = {
  play: async ({ canvas, step }) => {
    const table = canvas.getByRole("table", { name: "Prescription orders" });
    await step("Renders a header for every column", async () => {
      const headers = canvas.getAllByRole("columnheader").map((h) => h.textContent);
      await expect(headers).toEqual(["#Id", "Date", "Medication", "Dosage"]);
    });
    await step("Renders every row, with the key column in bold", async () => {
      await expect(bodyRows(table)).toHaveLength(orders.length);
      await expect(canvas.getByRole("cell", { name: "ORD-2025-001" })).toHaveClass("nx-table__key");
      await expect(canvas.getByRole("cell", { name: "Amoxicillin 500 mg" })).not.toHaveClass("nx-table__key");
    });
  },
};

const onView = fn();

export const CustomCells: Story = {
  args: {
    columns: [
      ...columns,
      {
        key: "actions",
        header: "",
        render: (row) => (
          <Button variant="ghost" size="sm" icon="view" aria-label={`View ${row.id}`} onClick={() => onView(row.id)}>
            View
          </Button>
        ),
      },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole("button", { name: /^View / })).toHaveLength(orders.length);
    await userEvent.click(canvas.getByRole("button", { name: "View ORD-2025-003" }));
    await expect(onView).toHaveBeenCalledWith("ORD-2025-003");
  },
};

export const WithPagination: Story = {
  render: function Render(args) {
    const [page, setPage] = useState(1);
    const perPage = 3;
    const rows = orders.slice((page - 1) * perPage, page * perPage);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Table {...args} rows={rows} />
        <Pagination
          page={page}
          pageCount={Math.ceil(orders.length / perPage)}
          onPageChange={setPage}
          summary={`${Math.min(page * perPage, orders.length)}/${orders.length} Orders`}
        />
      </div>
    );
  },
  play: async ({ canvas, userEvent, step }) => {
    const table = canvas.getByRole("table");
    const firstIds = () => bodyRows(table).map((r) => r.cells[0].textContent);
    await step("Page 1 shows the first three orders", async () => {
      await expect(firstIds()).toEqual(["ORD-2025-001", "ORD-2025-002", "ORD-2025-003"]);
    });
    await step("Page 2 shows the next three", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Page 2" }));
      await expect(firstIds()).toEqual(["ORD-2025-004", "ORD-2025-005", "ORD-2025-006"]);
      await expect(canvas.getByText("6/6 Orders")).toBeInTheDocument();
    });
  },
};
