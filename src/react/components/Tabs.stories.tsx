import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs } from "./Tabs";

const items = [
  { value: "upcoming", label: "Upcoming" },
  { value: "past", label: "Past" },
  { value: "cancelled", label: "Cancelled" },
];

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  args: { items, "aria-label": "Appointments" },
  argTypes: { onValueChange: { action: "changed" } },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcons: Story = {
  args: {
    items: [
      { value: "profile", label: "Profile", icon: "user-2" },
      { value: "notes", label: "Notes", icon: "add-note" },
      { value: "labs", label: "Lab results", icon: "lab" },
      { value: "rx", label: "Prescriptions", icon: "pharmacy" },
    ],
  },
};

export const WithDisabledTab: Story = {
  args: { items: [...items, { value: "archived", label: "Archived", disabled: true }] },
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
          onValueChange={setTab}
        />
        <div role="tabpanel" id={`panel-${tab}`} className="nx-body-b2">
          Showing {tab} appointments.
        </div>
      </div>
    );
  },
};
