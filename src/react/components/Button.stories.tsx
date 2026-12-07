import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { iconNames } from "../icons/iconData";

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Book appointment", variant: "fill", size: "md" },
  argTypes: {
    icon: { control: "select", options: [undefined, ...iconNames] },
    onClick: { action: "clicked" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fill: Story = {};

export const Outline: Story = { args: { variant: "outline", children: "Reschedule" } };

export const Ghost: Story = { args: { variant: "ghost", children: "View details" } };

export const WithIcon: Story = { args: { icon: "calendar-blank" } };

export const Disabled: Story = { args: { disabled: true, children: "Submit" } };

export const Critical: Story = {
  args: { variant: "ghost", size: "sm", critical: true, children: "Send crash report" },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
      <Button {...args} size="xl">Extra large</Button>
      <Button {...args} size="lg">Large</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="sm">Small</Button>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, max-content)", gap: 16 }}>
      {(["fill", "outline", "ghost"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Button variant={variant}>Default</Button>
          <Button variant={variant} icon="calendar-blank">With icon</Button>
          <Button variant={variant} disabled>Disabled</Button>
        </div>
      ))}
    </div>
  ),
};

export const Block: Story = {
  args: { block: true, children: "Save patient" },
  parameters: { layout: "padded" },
};
