import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../features/tasks/tasksSlice";

const AddTask = () => {
  const [value, setValue] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault();
    const description = value.trim();
    if (!description) return;
    dispatch(addTask(description));
    setValue("");
  };

  return (
    <form className="todo-input-section" onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        placeholder="Describe your next task"
        aria-label="Task description"
        autoComplete="off"
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit">Add Task</button>
    </form>
  );
};

export default AddTask;
