import { useEffect, useState } from "react";
import { Header } from "./Header";
import { ToDoList, type ToDo } from "./Todolist";
import "./page.css";
import "./todolist.css";

export type LoadState = "loading" | "error" | "ready";

export interface ToDoListComponentProps {
  /** Which state of the app to show */
  loadState: LoadState;
  /** Tasks shown when `loadState` is "ready" */
  todos?: ToDo[];
}

// Stable default, so ToDoList doesn't reset its list on every render
const EMPTY: ToDo[] = [];

export const ToDoListComponent = ({
  loadState,
  todos = EMPTY,
}: ToDoListComponentProps) => {
  if (loadState === "ready") return <ToDoList todos={todos} />;

  return (
    <section className="storybook-page">
      <div className="storybook-todolist">
        {loadState === "loading" ? (
          <p className="message" role="status">
            Loading tasks…
          </p>
        ) : (
          <p className="message" role="alert">
            Couldn't load your tasks.
          </p>
        )}
      </div>
    </section>
  );
};

type User = {
  name: string;
};

export const ToDoPage = () => {
  const [user, setUser] = useState<User>();
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [todos, setTodos] = useState<ToDo[]>(EMPTY);

  useEffect(() => {
    let ignore = false;
    fetch("/api/todos")
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<ToDo[]>;
      })
      .then((data) => {
        if (ignore) return;
        setTodos(data);
        setLoadState("ready");
      })
      .catch(() => {
        if (!ignore) setLoadState("error");
      });
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <article>
      <Header
        user={user}
        onLogin={() => setUser({ name: "Jane Doe" })}
        onLogout={() => setUser(undefined)}
        onCreateAccount={() => setUser({ name: "Jane Doe" })}
      />
      <ToDoListComponent loadState={loadState} todos={todos} />
    </article>
  );
};
