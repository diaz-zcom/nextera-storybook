import type { Meta, StoryObj } from "@storybook/react-vite";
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

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Icon {...args} size="sm" />
      <Icon {...args} size="md" />
      <Icon {...args} size="lg" />
    </div>
  ),
};

export const Colored: Story = {
  render: (args) => (
    <span style={{ color: "var(--nx-critical-foreground)" }}>
      <Icon {...args} name="alert" title="Error" />
    </span>
  ),
};
