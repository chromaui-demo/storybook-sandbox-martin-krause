import preview from "../../.storybook/preview";

import { expect } from "storybook/test";

import { ToDoListComponent } from "./ToDoPage";

const meta = preview.meta({
  title: "Example/ToDoListComponent",
  component: ToDoListComponent,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // a11y: { test: "todo" },
  },
  argTypes: {
    loadState: {
      control: "inline-radio",
      options: ["loading", "error", "ready"],
    },
  },
  args: {
    loadState: "loading",
    todos: [
      {
        id: "1",
        text: "Learn how to use MSW with Storybook",
        completed: false,
      },
      { id: "2", text: "Mock the network with MSW", completed: true },
    ],
  },
});

export const Loading = meta.story({
  name: "Loading",
  args: {
    loadState: "loading",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent(
      "Loading tasks…",
    );
  },
});

export const ErrorState = meta.story({
  name: "Error",
  args: {
    loadState: "error",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "Couldn't load your tasks.",
    );
  },
});

export const Ready = meta.story({
  name: "Ready",
  args: {
    loadState: "ready",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText("Learn how to use MSW with Storybook"),
    ).toBeInTheDocument();
  },
});
