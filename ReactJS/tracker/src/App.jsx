import {
  createContext,
  useContext,
  useReducer,
  useState,
  useEffect,
  useMemo,
  useCallback,
  memo,
} from "react";

// 1. useContext: Theme context to avoid prop drilling
const ThemeContext = createContext("light");

// 2. useReducer: Centralizes task state transitions
function taskReducer(state, action) {
  switch (action.type) {
    case "LOAD":
      return action.payload;
    case "ADD":
      return [
        { id: Date.now(), title: action.title, done: false },
        ...state,
      ];
    case "TOGGLE":
      return state.map((t) =>
        t.id === action.id ? { ...t, done: !t.done } : t
      );
    case "DELETE":
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
}

// Memoized child component to demonstrate useCallback in action
const TaskItem = memo(function TaskItem({ task, onToggle, onDelete }) {
  const theme = useContext(ThemeContext);
  console.log(`Rendering TaskItem: ${task.title}`);

  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "8px 12px",
        marginBottom: "6px",
        borderRadius: "6px",
        background: theme === "dark" ? "#262626" : "#f3f4f6",
      }}
    >
      <span
        onClick={() => onToggle(task.id)}
        style={{
          cursor: "pointer",
          textDecoration: task.done ? "line-through" : "none",
        }}
      >
        {task.done ? "✅" : "⬜"} {task.title}
      </span>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
});

export default function App() {
  // 3. useState: Local form, filter, and unrelated counter state
  const [theme, setTheme] = useState("light");
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("all");
  const [unrelatedCount, setUnrelatedCount] = useState(0);

  const [tasks, dispatch] = useReducer(taskReducer, []);

  // 4. useEffect: Hydrate from localStorage once on mount
  useEffect(() => {
    const saved = localStorage.getItem("hook_demo_tasks");
    if (saved) {
      dispatch({ type: "LOAD", payload: JSON.parse(saved) });
    } else {
      dispatch({
        type: "LOAD",
        payload: [
          { id: 1, title: "Master useState & useEffect", done: true },
          { id: 2, title: "Understand useMemo & useCallback", done: false },
        ],
      });
    }
  }, []);

  // 4b. useEffect: Sync tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("hook_demo_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // 5. useMemo: Re-filter & count only when tasks or filter change
  const { visibleTasks, completedCount } = useMemo(() => {
    console.log("Recomputing filtered tasks...");
    const completed = tasks.filter((t) => t.done).length;
    const filtered = tasks.filter((t) => {
      if (filter === "done") return t.done;
      if (filter === "pending") return !t.done;
      return true;
    });
    return { visibleTasks: filtered, completedCount: completed };
  }, [tasks, filter]);

  // 6. useCallback: Keep function references stable for memoized TaskItem
  const handleToggle = useCallback((id) => {
    dispatch({ type: "TOGGLE", id });
  }, []);

  const handleDelete = useCallback((id) => {
    dispatch({ type: "DELETE", id });
  }, []);

  function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch({ type: "ADD", title: title.trim() });
    setTitle("");
  }

  return (
    <ThemeContext value={theme}>
      <div
        style={{
          minHeight: "100vh",
          padding: "24px",
          fontFamily: "sans-serif",
          background: theme === "dark" ? "#121212" : "#ffffff",
          color: theme === "dark" ? "#f5f5f5" : "#111827",
        }}
      >
        <div style={{ maxWidth: "480px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h2>React Hooks Task Board</h2>
            <button
              onClick={() =>
                setTheme((prev) => (prev === "light" ? "dark" : "light"))
              }
            >
              Theme: {theme}
            </button>
          </div>

          <p>
            Completed: {completedCount} / {tasks.length}
          </p>

          <form onSubmit={handleAdd} style={{ display: "flex", gap: "8px" }}>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="New task..."
              style={{ flex: 1, padding: "8px" }}
            />
            <button type="submit">Add</button>
          </form>

          <div style={{ margin: "12px 0", display: "flex", gap: "8px" }}>
            {["all", "pending", "done"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{ fontWeight: filter === f ? "bold" : "normal" }}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>

          <ul style={{ listStyle: "none", padding: 0 }}>
            {visibleTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))}
          </ul>

          <hr style={{ margin: "20px 0" }} />
          <button onClick={() => setUnrelatedCount((c) => c + 1)}>
            Unrelated Re-render ({unrelatedCount})
          </button>
        </div>
      </div>
    </ThemeContext>
  );
}