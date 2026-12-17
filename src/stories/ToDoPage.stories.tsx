import preview from "../../.storybook/preview";

import { expect } from "storybook/test";
import { delay, http, HttpResponse } from "msw";

import { ToDoPage } from "./ToDoPage";
import type { ToDo } from "./Todolist";

const todos: ToDo[] = [
  { id: "1", text: "Learn how to use MSW with Storybook", completed: false },
  { id: "2", text: "Mock the network with MSW", completed: true },
];
const TODO_API = "/api/todos";
const meta = preview.meta({
  title: "Example/ToDoPage",
  component: ToDoPage,
  // tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
});

export const ReadyState = meta.story({
  name: "Ready",

  beforeEach({ msw }) {
    msw.use(http.get(TODO_API, () => HttpResponse.json(todos)));
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText("Learn how to use MSW with Storybook"),
    ).toBeInTheDocument();
  },
});

export const ErrorState = meta.story({
  name: "Error",
  // a11y not fixed yet
  parameters: { a11y: { test: "todo" } },
  beforeEach({ msw }) {
    msw.use(
      http.get(TODO_API, async () => {
        await delay(1000);
        return new HttpResponse(null, { status: 500 });
      }),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole("alert", {}, { timeout: 3000 }),
    ).toHaveTextContent("Couldn't load your tasks.");
  },
});
