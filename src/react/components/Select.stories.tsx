import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "./Select";

const departments = [
  { value: "cardiology", label: "Cardiology" },
  { value: "dermatology", label: "Dermatology" },
  { value: "neurology", label: "Neurology" },
  { value: "pediatrics", label: "Pediatrics" },
];

const meta = {
  title: "Components/Select",
  component: Select,
  args: { label: "Department", options: departments, placeholder: "Choose a department" },
  argTypes: { error: { control: "text" } },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = { args: { defaultValue: "cardiology", placeholder: undefined } };

export const WithHelperText: Story = { args: { helperText: "Where the patient will be seen" } };

export const Error: Story = { args: { error: "Choose a department to continue" } };

export const Disabled: Story = { args: { disabled: true } };
