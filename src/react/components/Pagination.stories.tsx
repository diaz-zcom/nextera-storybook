import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pagination } from "./Pagination";

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  args: { page: 1, pageCount: 3, summary: "8/24 Appointments", onPageChange: () => {} },
  argTypes: { onPageChange: { action: "page" } },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstPage: Story = {};

export const MiddlePage: Story = { args: { page: 2 } };

export const ManyPages: Story = { args: { page: 7, pageCount: 20, summary: "8/160 Appointments" } };

export const Interactive: Story = {
  render: function Render(args) {
    const [page, setPage] = useState(1);
    const perPage = 8;
    const total = 120;
    return (
      <Pagination
        {...args}
        page={page}
        pageCount={Math.ceil(total / perPage)}
        onPageChange={setPage}
        summary={`${Math.min(page * perPage, total)}/${total} Appointments`}
      />
    );
  },
};
