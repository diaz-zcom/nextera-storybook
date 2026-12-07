import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Search, SearchPanel, SearchSection, SearchList, SearchItem } from "./Search";
import { Chip, ChipGroup } from "./Chip";

const meta = {
  title: "Components/Search",
  component: Search,
  subcomponents: { SearchPanel, SearchSection, SearchList, SearchItem },
  args: { onFilterClick: () => {} },
  argTypes: { onFilterClick: { action: "filter" }, onValueChange: { action: "change" }, onClear: { action: "clear" } },
} satisfies Meta<typeof Search>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Web: Story = {};

export const Mobile: Story = { args: { mobile: true, placeholder: "Search" } };

export const WithText: Story = { args: { defaultValue: "Dr. Lorem" } };

export const WithoutFilter: Story = { args: { onFilterClick: undefined } };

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
};
