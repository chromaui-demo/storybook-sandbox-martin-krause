import preview from "../../.storybook/preview";

import { expect, fn } from "storybook/test";

import { ToDoList } from "./Todolist";

const meta = preview.meta({
  title: "Example/ToDoList",
  component: ToDoList,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    onAdd: fn(),
    onCompleted: fn(),
  },
});

export const Empty = meta.story({
  args: {
    todos: [],
  },
});

export const OneItem = meta.story({
  args: {
    todos: [{ id: "1", text: "Learn Storybook", completed: false }],
  },
});

export const ManyItems = meta.story({
  args: {
    todos: [
      ...OneItem.input.args.todos!,
      { id: "2", text: "Build a storybook", completed: false },
      { id: "3", text: "Write stories for each state", completed: true },
    ],
  },
});

// interactive tests
export const InteractiveAddingATask = meta.story({
  args: {
    ...OneItem.input.args,
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByLabelText("New task");
    await userEvent.type(input, "Buy milk");
    await userEvent.click(canvas.getByRole("button", { name: "Add task" }));

    await expect(canvas.getByText("Buy milk")).toBeInTheDocument();
    await expect(input).toHaveValue("");
    await expect(args.onAdd).toHaveBeenCalledWith("Buy milk");
  },
});

export const InteractiveCompletingATask = meta.story({
  args: {
    ...OneItem.input.args,
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Completed" }));

    await expect(
      canvas.queryByRole("button", { name: "Completed" }),
    ).not.toBeInTheDocument();
    await expect(canvas.getByTestId("item-1")).toHaveClass("completed");
    await expect(args.onCompleted).toHaveBeenCalledWith("1");
  },
});
