import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Icon } from "./Icon";
import { iconNames } from "./iconData";

const meta = {
  title: "Components/Icon",
  component: Icon,
  args: { name: "calendar-blank", size: "md" },
  argTypes: { name: { control: "select", options: iconNames } },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg")!;
    await expect(svg).toHaveAttribute("aria-hidden", "true");
    await expect(svg).toHaveAttribute("viewBox", "0 0 20 20");
    await expect(svg.getBoundingClientRect().width).toBe(20);
  },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Icon {...args} size="sm" />
      <Icon {...args} size="md" />
      <Icon {...args} size="lg" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const widths = [...canvasElement.querySelectorAll("svg")].map((s) => s.getBoundingClientRect().width);
    await expect(widths).toEqual([16, 20, 24]);
  },
};

export const Colored: Story = {
  render: (args) => (
    <span style={{ color: "var(--nx-critical-foreground)" }}>
      <Icon {...args} name="alert" title="Error" />
    </span>
  ),
  play: async ({ canvas }) => {
    const icon = canvas.getByRole("img", { name: "Error" });
    await expect(getComputedStyle(icon).color).toBe("rgb(214, 0, 0)");
  },
};
