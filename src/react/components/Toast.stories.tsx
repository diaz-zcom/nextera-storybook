import type { Meta, StoryObj } from "@storybook/react-vite";
import { Toast } from "./Toast";
import { Button } from "./Button";

const meta = {
  title: "Components/Toast",
  component: Toast,
  args: {
    variant: "success",
    title: "Request accepted",
    message: "Elena Rodriguez’s booking has been confirmed.",
    onClose: () => {},
  },
  argTypes: { onClose: { action: "closed" } },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {};

export const Error: Story = {
  args: { variant: "error", title: "Something went wrong", message: "We couldn’t save the prescription. Try again." },
};

export const ErrorWithAction: Story = {
  args: {
    variant: "error",
    title: "The app stopped unexpectedly",
    message: undefined,
    action: (
      <Button variant="ghost" size="sm" critical>
        Send crash report
      </Button>
    ),
  },
};

export const Info: Story = {
  args: { variant: "info", title: "Tip", message: "You can drag appointments to reschedule them." },
};

export const Neutral: Story = {
  args: { variant: "neutral", title: "New version available", message: "Refresh to get the latest features." },
};

export const TitleOnly: Story = { args: { message: undefined, title: "Changes saved" } };

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Toast variant="success" title="Request accepted" message="The booking has been confirmed." onClose={() => {}} />
      <Toast variant="error" title="Upload failed" message="The file is larger than 10 MB." onClose={() => {}} />
      <Toast variant="info" title="Tip" message="Press / to search from anywhere." onClose={() => {}} />
      <Toast variant="neutral" title="Scheduled maintenance" message="Sunday 02:00–04:00." onClose={() => {}} />
    </div>
  ),
};
