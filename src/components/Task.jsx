import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  editTask,
  removeTask,
  toggleTaskStatus,
} from "../features/tasks/tasksSlice";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.description);

  useEffect(() => {
    setDraft(task.description);
  }, [task.description]);

  const handleSave = () => {
    const nextValue = draft.trim();
    if (!nextValue) return;
    dispatch(editTask({ id: task.id, description: nextValue }));
    setIsEditing(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSave();
    }
    if (event.key === "Escape") {
      event.preventDefault();
      setDraft(task.description);
      setIsEditing(false);
    }
  };

  return (
    <li className={`todo-item ${task.isDone ? "completed" : ""}`}>
      <label className="todo-label">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => dispatch(toggleTaskStatus(task.id))}
        />
        {isEditing ? (
          <input
            className="edit-input"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span className="todo-text">{task.description}</span>
        )}
      </label>
      <div className="item-actions">
        {isEditing ? (
          <>
            <button type="button" className="primary-btn" onClick={handleSave}>
              Save
            </button>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                setDraft(task.description);
                setIsEditing(false);
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              type="button"
              className="ghost-btn"
              aria-label={`Delete ${task.description}`}
              onClick={() => dispatch(removeTask(task.id))}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
};

export default Task;
