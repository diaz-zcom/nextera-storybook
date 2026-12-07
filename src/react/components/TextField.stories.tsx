import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextField } from "./TextField";
import { iconNames } from "../icons/iconData";

const meta = {
  title: "Components/Text field",
  component: TextField,
  args: { label: "Patient name", placeholder: "Full name" },
  argTypes: {
    trailingIcon: { control: "select", options: [undefined, ...iconNames] },
    error: { control: "text" },
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHelperText: Story = {
  args: { label: "Emergency contact", type: "tel", placeholder: "Phone number", helperText: "Include the country code" },
};

export const Filled: Story = { args: { defaultValue: "Elena Rodriguez" } };

export const Error: Story = {
  args: { label: "Email", defaultValue: "elena@", error: "Enter a valid email address" },
};

export const Disabled: Story = { args: { disabled: true, defaultValue: "Elena Rodriguez", helperText: "Locked by admin" } };

export const WithTrailingIcon: Story = {
  args: { label: "Appointment date", placeholder: "DD/MM/YYYY", trailingIcon: "calendar-blank" },
};

export const Wide: Story = { args: { wide: true } };
