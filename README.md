# Storybook sandbox

Onboarding sandbox for _Technical Onboarding: Storybook & Chromatic_

## Branches

Each item has its own branch, and each branch builds on the one before it.

| Branch     | Item                                                | What it adds                                                                                                                                                                                    |
| ---------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `main`     | 1.3 Create a sandbox on the latest Storybook        | React + Vite project scaffolded with `npm create storybook@latest` (Recommended setup: docs, Vitest addon, accessibility addon, agent skills)                                                   |
| `feat/1-4` | 1.4 Write stories for each meaningful state         | `ToDoList` component with CSF 4 stories: `Empty`, `OneItem`, `ManyItems`, plus `play` functions for adding and completing a task                                                                |
| `feat/1-5` | 1.5 Mock network requests with MSW                  | `ToDoPage` fetches `/api/todos`; MSW stories for a success response and an error response with a delay. `ToDoListComponent` shows the loading, error and ready states, switchable from Controls |
| `feat/1-6` | 1.6 Run interaction and accessibility tests locally | Accessibility tests fail on violations project-wide; one known contrast issue marked `todo`                                                                                                     |

```
main
  |
   ─> feat/1-4
    |
     ─> feat/1-5
      |
       ─> feat/1-6
```

## Components

| Component           | File                       | Stories                         | Purpose                                                                     |
| ------------------- | -------------------------- | ------------------------------- | --------------------------------------------------------------------------- |
| `ToDoList`          | `src/stories/Todolist.tsx` | `Todolist.stories.tsx`          | The list: add-task form, items, Completed buttons                           |
| `ToDoListComponent` | `src/stories/ToDoPage.tsx` | `ToDoListComponent.stories.tsx` | Shows the loading, error or ready state (`loadState` control)               |
| `ToDoPage`          | `src/stories/ToDoPage.tsx` | `ToDoPage.stories.tsx`          | Header plus the list, with data fetched from `/api/todos` (mocked with MSW) |

The Button, Header and Page components in `src/stories/` are the Storybook installer's examples.
