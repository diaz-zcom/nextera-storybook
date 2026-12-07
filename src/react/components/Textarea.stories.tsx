import type { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea } from "./Textarea";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  args: { label: "Reason for consultation", placeholder: "Describe symptoms", maxLength: 500, wide: true },
  argTypes: { error: { control: "text" } },
  decorators: [(Story) => <div style={{ maxWidth: 459 }}><Story /></div>],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHelperText: Story = { args: { helperText: "Visible to the care team only" } };

export const Filled: Story = {
  args: { defaultValue: "Persistent headache for three days, worse in the morning." },
};

export const Error: Story = { args: { error: "Add a reason before booking" } };

export const Disabled: Story = { args: { disabled: true, defaultValue: "Follow-up after surgery." } };

export const NoCounter: Story = { args: { maxLength: undefined } };
