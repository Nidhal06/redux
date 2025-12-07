import "./App.css";
import { useSelector } from "react-redux";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import { selectRemainingCount } from "./features/tasks/tasksSlice";

function App() {
  const remainingCount = useSelector(selectRemainingCount);
  const taskLabel = remainingCount === 1 ? "task" : "tasks";

  return (
    <div className="app-shell">
      <div className="container">
        <header>
          <span className="hero-badge">Redux Checkpoint</span>
          <h1>Todo App</h1>
          <p className="subtitle">
            Redux-powered tracker for everything on your plate
          </p>
        </header>

        <AddTask />
        <ListTask />

        <div className="stats">
          <span className="stats-badge">
            <span className="glow-dot" aria-hidden="true" /> Focus Mode
          </span>
          <span className="stats-value" id="taskCount">
            {remainingCount}
            <span> {taskLabel} in queue</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;
