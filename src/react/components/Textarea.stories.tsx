import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Textarea } from "./Textarea";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  args: {
    label: "Reason for consultation",
    placeholder: "Describe symptoms",
    maxLength: 500,
    wide: true,
    onChange: fn(),
  },
  argTypes: { error: { control: "text" } },
  decorators: [(Story) => <div style={{ maxWidth: 459 }}><Story /></div>],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args, step }) => {
    const textarea = canvas.getByLabelText("Reason for consultation");
    await step("The counter starts at 0", async () => {
      await expect(canvas.getByText("0/500")).toBeInTheDocument();
    });
    await step("Typing updates the counter", async () => {
      await userEvent.type(textarea, "Headache");
      await expect(textarea).toHaveValue("Headache");
      await expect(canvas.getByText("8/500")).toBeInTheDocument();
      await expect(args.onChange).toHaveBeenCalledTimes(8);
    });
    await step("Accepts line breaks", async () => {
      await userEvent.type(textarea, "{Enter}Since Monday");
      await expect(textarea).toHaveValue("Headache\nSince Monday");
      await expect(canvas.getByText("21/500")).toBeInTheDocument();
    });
  },
};

export const WithHelperText: Story = {
  args: { helperText: "Visible to the care team only" },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Reason for consultation")).toHaveAccessibleDescription(
      "Visible to the care team only"
    );
  },
};

export const Filled: Story = {
  args: { defaultValue: "Persistent headache for three days, worse in the morning." },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("57/500")).toBeInTheDocument();
  },
};

export const Error: Story = {
  args: { error: "Add a reason before booking" },
  play: async ({ canvas }) => {
    const textarea = canvas.getByLabelText("Reason for consultation");
    await expect(textarea).toBeInvalid();
    await expect(textarea).toHaveAccessibleDescription("Add a reason before booking");
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Follow-up after surgery." },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Reason for consultation")).toBeDisabled();
  },
};

export const CharacterLimit: Story = {
  args: { maxLength: 10, label: "Short note" },
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByLabelText("Short note");
    await userEvent.type(textarea, "This is far too long");
    await expect(textarea).toHaveValue("This is fa");
    await expect(canvas.getByText("10/10")).toBeInTheDocument();
  },
};

export const NoCounter: Story = {
  args: { maxLength: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText(/\/500/)).not.toBeInTheDocument();
  },
};
