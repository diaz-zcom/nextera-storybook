import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Button } from "./Button";
import { iconNames } from "../icons/iconData";

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Book appointment", variant: "fill", size: "md", onClick: fn() },
  argTypes: {
    icon: { control: "select", options: [undefined, ...iconNames] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fill: Story = {
  play: async ({ canvas, userEvent, args, step }) => {
    const button = canvas.getByRole("button", { name: "Book appointment" });
    await step("Renders as a fill button", async () => {
      await expect(button).toHaveClass("nx-btn", "nx-btn--fill", "nx-btn--md");
      await expect(button).toHaveAttribute("type", "button");
    });
    await step("Calls onClick when clicked", async () => {
      await userEvent.click(button);
      await expect(args.onClick).toHaveBeenCalledTimes(1);
    });
    await step("Can be reached and pressed with the keyboard", async () => {
      button.blur();
      await userEvent.tab();
      await expect(button).toHaveFocus();
      await userEvent.keyboard("{Enter}");
      await expect(args.onClick).toHaveBeenCalledTimes(2);
    });
  },
};

export const Outline: Story = {
  args: { variant: "outline", children: "Reschedule" },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Reschedule" });
    await expect(button).toHaveClass("nx-btn--outline");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const Ghost: Story = {
  args: { variant: "ghost", children: "View details" },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "View details" });
    await expect(button).toHaveClass("nx-btn--ghost");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const WithIcon: Story = {
  args: { icon: "calendar-blank" },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Book appointment" });
    const icon = button.querySelector("svg");
    await expect(icon).toHaveClass("nx-icon");
    await expect(icon).toHaveAttribute("aria-hidden", "true");
  },
};

export const Disabled: Story = {
  args: { disabled: true, children: "Submit" },
  play: async ({ canvas, args, step }) => {
    const button = canvas.getByRole("button", { name: "Submit" });
    await expect(button).toBeDisabled();
    await step("Ignores clicks", async () => {
      button.click();
      await expect(args.onClick).not.toHaveBeenCalled();
    });
  },
};

export const Critical: Story = {
  args: { variant: "ghost", size: "sm", critical: true, children: "Send crash report" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Send crash report" })).toHaveClass(
      "nx-btn--critical",
      "nx-btn--sm"
    );
  },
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
  play: async ({ canvas, step }) => {
    const expected = { "Extra large": 56, Large: 48, Medium: 40, Small: 32 };
    for (const [name, height] of Object.entries(expected)) {
      await step(`${name} is ${height}px tall`, async () => {
        await expect(canvas.getByRole("button", { name }).getBoundingClientRect().height).toBe(height);
      });
    }
  },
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
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("button")).toHaveLength(9);
    await expect(canvas.getAllByRole("button", { name: "Disabled" }).every((b) => (b as HTMLButtonElement).disabled)).toBe(true);
  },
};

export const Block: Story = {
  args: { block: true, children: "Save patient" },
  parameters: { layout: "padded" },
  play: async ({ canvas, canvasElement }) => {
    const button = canvas.getByRole("button", { name: "Save patient" });
    const container = button.parentElement ?? canvasElement;
    await expect(button.getBoundingClientRect().width).toBe(container.getBoundingClientRect().width);
  },
};
