import { useDispatch, useSelector } from "react-redux";
import Task from "./Task";
import {
  selectFilter,
  selectFilteredTasks,
  setFilter,
} from "../features/tasks/tasksSlice";

const FILTER_OPTIONS = [
  { label: "All", value: "all" },
  { label: "Done", value: "done" },
  { label: "Not Done", value: "notDone" },
];

const ListTask = () => {
  const dispatch = useDispatch();
  const filter = useSelector(selectFilter);
  const tasks = useSelector(selectFilteredTasks);

  return (
    <div className="tasks-panel">
      <div className="filters" role="group" aria-label="Filter tasks">
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`filter-btn ${filter === option.value ? "active" : ""}`}
            onClick={() => dispatch(setFilter(option.value))}
          >
            {option.label}
          </button>
        ))}
      </div>
      <ul className="todo-list">
        {tasks.length === 0 ? (
          <li className="empty-state">No tasks under this filter yet.</li>
        ) : (
          tasks.map((task) => <Task key={task.id} task={task} />)
        )}
      </ul>
    </div>
  );
};

export default ListTask;
