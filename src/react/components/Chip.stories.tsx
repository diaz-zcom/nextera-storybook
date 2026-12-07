import type { Meta, StoryObj } from "@storybook/react-vite";
import { Chip, ChipGroup } from "./Chip";
import { iconNames } from "../icons/iconData";

const meta = {
  title: "Components/Chip",
  component: Chip,
  subcomponents: { ChipGroup },
  args: { children: "Today" },
  argTypes: {
    icon: { control: "select", options: [undefined, ...iconNames] },
    onClick: { action: "clicked" },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcon: Story = { args: { icon: "calendar-blank" } };

export const Group: Story = {
  render: () => (
    <ChipGroup>
      {["Today", "This week", "This month", "Doctors", "Patients", "Appointments"].map((label) => (
        <Chip key={label}>{label}</Chip>
      ))}
    </ChipGroup>
  ),
};
