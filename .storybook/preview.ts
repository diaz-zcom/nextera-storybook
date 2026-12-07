import type { Preview } from "@storybook/react-vite";
// The source CSS, so token or component edits show up live in Storybook.
import "../css/nextera.css";

const preview: Preview = {
  parameters: {
    layout: "padded",
    controls: { expanded: true, sort: "requiredFirst" },
    options: {
      storySort: {
        order: ["Introduction", "Foundations", ["Colors", "Typography", "Icons"], "Components"],
      },
    },
  },
  tags: ["autodocs"],
};

export default preview;
