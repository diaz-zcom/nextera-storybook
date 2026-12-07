import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Toast } from "./Toast";
import { Button } from "./Button";

const meta = {
  title: "Components/Toast",
  component: Toast,
  args: {
    variant: "success",
    title: "Request accepted",
    message: "Elena Rodriguez’s booking has been confirmed.",
    onClose: fn(),
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  play: async ({ canvas, userEvent, args, step }) => {
    const toast = canvas.getByRole("status");
    await step("Announces politely as a status", async () => {
      await expect(toast).toHaveClass("nx-toast--success");
      await expect(toast).toHaveTextContent("Request accepted");
    });
    await step("The close button calls onClose", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Dismiss" }));
      await expect(args.onClose).toHaveBeenCalledTimes(1);
    });
  },
};

export const Error: Story = {
  args: { variant: "error", title: "Something went wrong", message: "We couldn’t save the prescription. Try again." },
  play: async ({ canvas }) => {
    const toast = canvas.getByRole("alert");
    await expect(toast).toHaveClass("nx-toast--error");
    await expect(toast).toHaveTextContent("Something went wrong");
  },
};

const sendReport = fn();

export const ErrorWithAction: Story = {
  args: {
    variant: "error",
    title: "The app stopped unexpectedly",
    message: undefined,
    action: (
      <Button variant="ghost" size="sm" critical onClick={sendReport}>
        Send crash report
      </Button>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole("button", { name: "Dismiss" })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Send crash report" }));
    await expect(sendReport).toHaveBeenCalled();
  },
};

export const Info: Story = {
  args: { variant: "info", title: "Tip", message: "You can drag appointments to reschedule them." },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveClass("nx-toast--info");
  },
};

export const Neutral: Story = {
  args: { variant: "neutral", title: "New version available", message: "Refresh to get the latest features." },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveClass("nx-toast--neutral");
  },
};

export const TitleOnly: Story = {
  args: { message: undefined, title: "Changes saved" },
  play: async ({ canvas }) => {
    const toast = canvas.getByRole("status");
    await expect(toast.querySelector(".nx-toast__message")).not.toBeInTheDocument();
  },
};

export const AllVariants: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Toast variant="success" title="Request accepted" message="The booking has been confirmed." onClose={args.onClose} />
      <Toast variant="error" title="Upload failed" message="The file is larger than 10 MB." onClose={args.onClose} />
      <Toast variant="info" title="Tip" message="Press / to search from anywhere." onClose={args.onClose} />
      <Toast variant="neutral" title="Scheduled maintenance" message="Sunday 02:00–04:00." onClose={args.onClose} />
    </div>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getAllByRole("status")).toHaveLength(3);
    await expect(canvas.getAllByRole("alert")).toHaveLength(1);
    for (const button of canvas.getAllByRole("button", { name: "Dismiss" })) await userEvent.click(button);
    await expect(args.onClose).toHaveBeenCalledTimes(4);
  },
};
