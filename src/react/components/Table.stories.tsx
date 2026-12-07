import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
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

export const Default: Story = {};

export const CustomCells: Story = {
  args: {
    columns: [
      ...columns,
      {
        key: "actions",
        header: "",
        render: () => (
          <Button variant="ghost" size="sm" icon="view">
            View
          </Button>
        ),
      },
    ],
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
};
