import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { TextField } from "./TextField";
import { iconNames } from "../icons/iconData";

const meta = {
  title: "Components/Text field",
  component: TextField,
  args: { label: "Patient name", placeholder: "Full name", onChange: fn() },
  argTypes: {
    trailingIcon: { control: "select", options: [undefined, ...iconNames] },
    error: { control: "text" },
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args, step }) => {
    const input = canvas.getByLabelText("Patient name");
    await step("The label is connected to the input", async () => {
      await expect(input).toHaveAttribute("placeholder", "Full name");
    });
    await step("Typing updates the value and calls onChange", async () => {
      await userEvent.type(input, "Elena Rodriguez");
      await expect(input).toHaveValue("Elena Rodriguez");
      await expect(args.onChange).toHaveBeenCalledTimes("Elena Rodriguez".length);
    });
    await step("Clearing empties the field", async () => {
      await userEvent.clear(input);
      await expect(input).toHaveValue("");
    });
  },
};

export const WithHelperText: Story = {
  args: { label: "Emergency contact", type: "tel", placeholder: "Phone number", helperText: "Include the country code" },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Emergency contact");
    await expect(input).toHaveAccessibleDescription("Include the country code");
    await userEvent.type(input, "+1 555 0100");
    await expect(input).toHaveValue("+1 555 0100");
  },
};

export const Filled: Story = {
  args: { defaultValue: "Elena Rodriguez" },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Patient name");
    await expect(input).toHaveValue("Elena Rodriguez");
    await userEvent.type(input, " Jr.");
    await expect(input).toHaveValue("Elena Rodriguez Jr.");
  },
};

export const Error: Story = {
  args: { label: "Email", defaultValue: "elena@", error: "Enter a valid email address" },
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText("Email");
    await expect(input).toBeInvalid();
    await expect(input).toHaveAccessibleDescription("Enter a valid email address");
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Elena Rodriguez", helperText: "Locked by admin" },
  play: async ({ canvas, args }) => {
    const input = canvas.getByLabelText("Patient name");
    await expect(input).toBeDisabled();
    await expect(input).toHaveValue("Elena Rodriguez");
    await expect(canvas.getByText("Locked by admin")).toBeInTheDocument();
    await expect(args.onChange).not.toHaveBeenCalled();
  },
};

export const WithTrailingIcon: Story = {
  args: { label: "Appointment date", placeholder: "DD/MM/YYYY", trailingIcon: "calendar-blank" },
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText("Appointment date");
    await expect(input.parentElement?.querySelector("svg.nx-icon")).toBeInTheDocument();
  },
};

export const Wide: Story = {
  args: { wide: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Patient name").closest(".nx-field")).toHaveClass("nx-field--wide");
  },
};
