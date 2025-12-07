import { createSlice, nanoid } from "@reduxjs/toolkit";

const FILTERS = {
  all: () => true,
  done: (task) => task.isDone,
  notDone: (task) => !task.isDone,
};

const initialState = {
  items: [],
  filter: "all",
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(description) {
        const cleanedDescription = description.trim();
        return {
          payload: {
            id: nanoid(),
            description: cleanedDescription,
            isDone: false,
          },
        };
      },
    },
    toggleTaskStatus(state, action) {
      const task = state.items.find((item) => item.id === action.payload);
      if (task) {
        task.isDone = !task.isDone;
      }
    },
    removeTask(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    editTask(state, action) {
      const { id, description } = action.payload;
      const trimmed = description.trim();
      if (!trimmed) return;
      const task = state.items.find((item) => item.id === id);
      if (task) {
        task.description = trimmed;
      }
    },
    setFilter(state, action) {
      const nextFilter = action.payload;
      state.filter = FILTERS[nextFilter] ? nextFilter : state.filter;
    },
  },
});

export const { addTask, toggleTaskStatus, removeTask, editTask, setFilter } =
  tasksSlice.actions;

const selectTasksState = (state) => state.tasks;

export const selectAllTasks = (state) => selectTasksState(state).items;
export const selectFilter = (state) => selectTasksState(state).filter;
export const selectFilteredTasks = (state) => {
  const tasks = selectAllTasks(state);
  const activeFilter = selectFilter(state);
  const predicate = FILTERS[activeFilter] ?? FILTERS.all;
  return tasks.filter(predicate);
};
export const selectRemainingCount = (state) =>
  selectAllTasks(state).filter((task) => !task.isDone).length;

export default tasksSlice.reducer;
