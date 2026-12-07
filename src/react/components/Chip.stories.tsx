import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Chip, ChipGroup } from "./Chip";
import { iconNames } from "../icons/iconData";

const meta = {
  title: "Components/Chip",
  component: Chip,
  subcomponents: { ChipGroup },
  args: { children: "Today", onClick: fn() },
  argTypes: {
    icon: { control: "select", options: [undefined, ...iconNames] },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const chip = canvas.getByRole("button", { name: "Today" });
    await expect(chip).toHaveClass("nx-chip");
    await userEvent.click(chip);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const WithIcon: Story = {
  args: { icon: "calendar-blank" },
  play: async ({ canvas }) => {
    const chip = canvas.getByRole("button", { name: "Today" });
    await expect(chip.querySelector("svg")).toHaveClass("nx-icon--sm");
  },
};

const groupLabels = ["Today", "This week", "This month", "Doctors", "Patients", "Appointments"];

export const Group: Story = {
  render: (args) => (
    <ChipGroup>
      {groupLabels.map((label) => (
        <Chip key={label} onClick={args.onClick}>
          {label}
        </Chip>
      ))}
    </ChipGroup>
  ),
  play: async ({ canvas, userEvent, args, step }) => {
    await expect(canvas.getAllByRole("button")).toHaveLength(groupLabels.length);
    await step("Each chip is clickable", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "This week" }));
      await userEvent.click(canvas.getByRole("button", { name: "Patients" }));
      await expect(args.onClick).toHaveBeenCalledTimes(2);
    });
  },
};
