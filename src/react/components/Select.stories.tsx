import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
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
  args: { label: "Department", options: departments, placeholder: "Choose a department", onChange: fn() },
  argTypes: { error: { control: "text" } },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args, step }) => {
    const select = canvas.getByLabelText("Department");
    await step("Starts on the placeholder", async () => {
      await expect(select).toHaveValue("");
      await expect(canvas.getByRole("option", { name: "Choose a department" })).toBeDisabled();
    });
    await step("Choosing an option updates the value", async () => {
      await userEvent.selectOptions(select, "neurology");
      await expect(select).toHaveValue("neurology");
      await expect(args.onChange).toHaveBeenCalledTimes(1);
    });
  },
};

export const Selected: Story = {
  args: { defaultValue: "cardiology", placeholder: undefined },
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByLabelText("Department");
    await expect(select).toHaveValue("cardiology");
    await userEvent.selectOptions(select, "Pediatrics");
    await expect(select).toHaveValue("pediatrics");
  },
};

export const WithHelperText: Story = {
  args: { helperText: "Where the patient will be seen" },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Department")).toHaveAccessibleDescription("Where the patient will be seen");
  },
};

export const Error: Story = {
  args: { error: "Choose a department to continue" },
  play: async ({ canvas }) => {
    const select = canvas.getByLabelText("Department");
    await expect(select).toBeInvalid();
    await expect(select).toHaveAccessibleDescription("Choose a department to continue");
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Department")).toBeDisabled();
  },
};
