import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Tabs } from "./Tabs";

const items = [
  { value: "upcoming", label: "Upcoming" },
  { value: "past", label: "Past" },
  { value: "cancelled", label: "Cancelled" },
];

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  args: { items, "aria-label": "Appointments", onValueChange: fn() },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args, step }) => {
    const tab = (name: string) => canvas.getByRole("tab", { name });
    await step("The first tab starts selected", async () => {
      await expect(canvas.getByRole("tablist", { name: "Appointments" })).toBeInTheDocument();
      await expect(tab("Upcoming")).toHaveAttribute("aria-selected", "true");
    });
    await step("Clicking a tab selects it", async () => {
      await userEvent.click(tab("Past"));
      await expect(tab("Past")).toHaveAttribute("aria-selected", "true");
      await expect(tab("Upcoming")).toHaveAttribute("aria-selected", "false");
      await expect(args.onValueChange).toHaveBeenLastCalledWith("past");
    });
    await step("Arrow keys move and wrap around", async () => {
      await userEvent.keyboard("{ArrowRight}");
      await expect(tab("Cancelled")).toHaveFocus();
      await expect(tab("Cancelled")).toHaveAttribute("aria-selected", "true");
      await userEvent.keyboard("{ArrowRight}");
      await expect(tab("Upcoming")).toHaveFocus();
      await userEvent.keyboard("{ArrowLeft}");
      await expect(tab("Cancelled")).toHaveFocus();
    });
    await step("Home and End jump to the ends", async () => {
      await userEvent.keyboard("{Home}");
      await expect(tab("Upcoming")).toHaveAttribute("aria-selected", "true");
      await userEvent.keyboard("{End}");
      await expect(tab("Cancelled")).toHaveAttribute("aria-selected", "true");
    });
  },
};

export const WithIcons: Story = {
  args: {
    items: [
      { value: "profile", label: "Profile", icon: "user-2" },
      { value: "notes", label: "Notes", icon: "add-note" },
      { value: "labs", label: "Lab results", icon: "lab" },
      { value: "rx", label: "Prescriptions", icon: "pharmacy" },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const labs = canvas.getByRole("tab", { name: "Lab results" });
    await expect(labs.querySelector("svg.nx-icon")).toBeInTheDocument();
    await userEvent.click(labs);
    await expect(labs).toHaveAttribute("aria-selected", "true");
  },
};

export const WithDisabledTab: Story = {
  args: { items: [...items, { value: "archived", label: "Archived", disabled: true }] },
  play: async ({ canvas, userEvent, step }) => {
    const archived = canvas.getByRole("tab", { name: "Archived" });
    await expect(archived).toBeDisabled();
    await step("Arrow keys skip the disabled tab", async () => {
      await userEvent.click(canvas.getByRole("tab", { name: "Cancelled" }));
      await userEvent.keyboard("{ArrowRight}");
      await expect(canvas.getByRole("tab", { name: "Upcoming" })).toHaveFocus();
      await expect(archived).toHaveAttribute("aria-selected", "false");
    });
  },
};

export const WithPanels: Story = {
  render: function Render(args) {
    const [tab, setTab] = useState("upcoming");
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Tabs
          {...args}
          items={items.map((t) => ({ ...t, panelId: `panel-${t.value}` }))}
          value={tab}
          onValueChange={(v) => {
            setTab(v);
            args.onValueChange?.(v);
          }}
        />
        <div role="tabpanel" id={`panel-${tab}`} className="nx-body-b2">
          Showing {tab} appointments.
        </div>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Showing upcoming appointments.");
    await userEvent.click(canvas.getByRole("tab", { name: "Cancelled" }));
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Showing cancelled appointments.");
    await expect(canvas.getByRole("tab", { name: "Cancelled" })).toHaveAttribute("aria-controls", "panel-cancelled");
  },
};
