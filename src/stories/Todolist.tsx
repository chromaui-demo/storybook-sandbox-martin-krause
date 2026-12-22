import { useId, useState, type SubmitEvent } from "react";
import { Button } from "./Button";
import "./page.css";
import "./todolist.css";

export type ToDo = {
  id: string;
  text: string;
  completed: boolean;
};

export interface ToDoListProps {
  /** Array of ToDo Objects (id, string, completed) */
  todos?: ToDo[];
  /** Handles adding a new task (text: is the task description) */
  onAdd?: (text: string) => void;
  /** Handles completing a task (id: is the task id) */
  onCompleted?: (id: string) => void;
}

// Stable default: a fresh `[]` on every render would trigger the reset below forever
const EMPTY: ToDo[] = [];

export const ToDoList = ({
  todos = EMPTY,
  onAdd,
  onCompleted,
}: ToDoListProps) => {
  const [items, setItems] = useState(todos);
  const [prevTodos, setPrevTodos] = useState(todos);
  const [text, setText] = useState("");
  const inputId = useId();

  // reset when the `todos` prop changes preserves controls pane
  if (todos !== prevTodos) {
    setPrevTodos(todos);
    setItems(todos);
  }

  const add = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setItems((current) => [
      ...current,
      { id: crypto.randomUUID(), text: trimmed, completed: false },
    ]);
    setText("");
    onAdd?.(trimmed);
  };

  const complete = (id: string) => {
    setItems((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: true } : todo,
      ),
    );
    onCompleted?.(id);
  };

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    add();
  };

  return (
    <section className="storybook-page">
      <div className="storybook-todolist">
        <form className="add-form" onSubmit={submit} aria-hidden="true">
          <label htmlFor={inputId}>New task</label>
          <input
            id={inputId}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="What needs doing?"
          />
          <Button primary size="small" onClick={add} label="Add task" />
        </form>

        {items.length > 0 ? (
          <ul>
            {items.map((todo) => (
              <li
                key={todo.id}
                data-testid={`item-${todo.id}`}
                className={todo.completed ? "item completed" : "item"}
              >
                <h2 className="text">{todo.text}</h2>
                {!todo.completed ? (
                  <Button
                    size="small"
                    onClick={() => complete(todo.id)}
                    label="Completed"
                  />
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty">
            <h2>All done! Add a task above.</h2>
          </div>
        )}
      </div>
    </section>
  );
};
