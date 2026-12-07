import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Search, SearchPanel, SearchSection, SearchList, SearchItem } from "./Search";
import { Chip, ChipGroup } from "./Chip";

const meta = {
  title: "Components/Search",
  component: Search,
  subcomponents: { SearchPanel, SearchSection, SearchList, SearchItem },
  args: { onFilterClick: fn(), onValueChange: fn(), onClear: fn() },
} satisfies Meta<typeof Search>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Web: Story = {
  play: async ({ canvas, userEvent, args, step }) => {
    const input = canvas.getByRole("searchbox", { name: "Search" });
    await step("No clear button while empty", async () => {
      await expect(canvas.queryByRole("button", { name: "Clear search" })).not.toBeInTheDocument();
    });
    await step("Typing reports each change", async () => {
      await userEvent.type(input, "Dr. Lo");
      await expect(input).toHaveValue("Dr. Lo");
      await expect(args.onValueChange).toHaveBeenLastCalledWith("Dr. Lo");
    });
    await step("The clear button empties the field and refocuses it", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Clear search" }));
      await expect(input).toHaveValue("");
      await expect(input).toHaveFocus();
      await expect(args.onClear).toHaveBeenCalledTimes(1);
      await expect(args.onValueChange).toHaveBeenLastCalledWith("");
    });
    await step("The filter button calls onFilterClick", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Filters" }));
      await expect(args.onFilterClick).toHaveBeenCalledTimes(1);
    });
  },
};

export const Mobile: Story = {
  args: { mobile: true, placeholder: "Search" },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("searchbox", { name: "Search" });
    await expect(input.closest(".nx-search")).toHaveClass("nx-search--mobile");
    await userEvent.type(input, "Elena");
    await expect(input).toHaveValue("Elena");
  },
};

export const WithText: Story = {
  args: { defaultValue: "Dr. Lorem" },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("searchbox", { name: "Search" });
    await expect(input).toHaveValue("Dr. Lorem");
    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }));
    await expect(input).toHaveValue("");
    await expect(args.onClear).toHaveBeenCalled();
  },
};

export const WithoutFilter: Story = {
  args: { onFilterClick: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("button", { name: "Filters" })).not.toBeInTheDocument();
  },
};

const recent = ["Dr. Lorem Ipsum", "Elena Rodriguez", "Cardiology follow-up"];

export const WithSuggestions: Story = {
  render: function Render(args) {
    const [items, setItems] = useState(recent);
    return (
      <Search
        {...args}
        panel={
          <SearchPanel>
            <SearchSection title="What can we help you find?">
              <ChipGroup>
                <Chip>Doctors</Chip>
                <Chip>Patients</Chip>
                <Chip>Appointments</Chip>
              </ChipGroup>
            </SearchSection>
            {items.length > 0 && (
              <SearchSection title="Recent search" onClear={() => setItems([])}>
                <SearchList>
                  {items.map((item) => (
                    <SearchItem key={item}>{item}</SearchItem>
                  ))}
                </SearchList>
              </SearchSection>
            )}
          </SearchPanel>
        }
      />
    );
  },
  play: async ({ canvas, userEvent, step }) => {
    await step("Shows suggestion chips and recent searches", async () => {
      await expect(canvas.getAllByRole("button", { name: /Doctors|Patients|Appointments/ })).toHaveLength(3);
      await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    });
    await step("“Clear all” removes the recent searches", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Clear all" }));
      await expect(canvas.queryByText("Recent search")).not.toBeInTheDocument();
      await expect(canvas.queryAllByRole("listitem")).toHaveLength(0);
    });
  },
};
