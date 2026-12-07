import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Pagination } from "./Pagination";

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  args: { page: 1, pageCount: 3, summary: "8/24 Appointments", onPageChange: fn() },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstPage: Story = {
  play: async ({ canvas, userEvent, args, step }) => {
    await step("Page 1 is current and Previous is disabled", async () => {
      await expect(canvas.getByRole("navigation", { name: "Pagination" })).toHaveTextContent("Showing8/24 Appointments");
      await expect(canvas.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
      await expect(canvas.getByRole("button", { name: "Previous" })).toBeDisabled();
    });
    await step("Next and page numbers report the page", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Next" }));
      await expect(args.onPageChange).toHaveBeenLastCalledWith(2);
      await userEvent.click(canvas.getByRole("button", { name: "Page 3" }));
      await expect(args.onPageChange).toHaveBeenLastCalledWith(3);
    });
  },
};

export const MiddlePage: Story = {
  args: { page: 2 },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole("button", { name: "Previous" })).toBeEnabled();
    await expect(canvas.getByRole("button", { name: "Next" })).toBeEnabled();
    await userEvent.click(canvas.getByRole("button", { name: "Previous" }));
    await expect(args.onPageChange).toHaveBeenLastCalledWith(1);
  },
};

export const LastPage: Story = {
  args: { page: 3 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Next" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Page 3" })).toHaveAttribute("aria-current", "page");
  },
};

export const ManyPages: Story = {
  args: { page: 7, pageCount: 20, summary: "8/160 Appointments" },
  play: async ({ canvas }) => {
    const pages = canvas.getAllByRole("button", { name: /^Page / }).map((b) => b.textContent);
    await expect(pages).toEqual(["1", "6", "7", "8", "20"]);
    await expect(canvas.getAllByText("…")).toHaveLength(2);
  },
};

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
        onPageChange={(p) => {
          setPage(p);
          args.onPageChange(p);
        }}
        summary={`${Math.min(page * perPage, total)}/${total} Appointments`}
      />
    );
  },
  play: async ({ canvas, userEvent, step }) => {
    const current = () => canvas.getByRole("button", { current: "page" });
    await step("Next moves forward and updates the summary", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Next" }));
      await expect(current()).toHaveTextContent("2");
      await expect(canvas.getByText("16/120 Appointments")).toBeInTheDocument();
    });
    await step("Jumping to the last page disables Next", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Page 15" }));
      await expect(current()).toHaveTextContent("15");
      await expect(canvas.getByRole("button", { name: "Next" })).toBeDisabled();
      await expect(canvas.getByText("120/120 Appointments")).toBeInTheDocument();
    });
  },
};
