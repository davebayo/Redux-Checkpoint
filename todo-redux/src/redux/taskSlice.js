import { createSlice } from "@reduxjs/toolkit";

let idCounter = 1; // simple counter to generate unique IDs

const taskSlice = createSlice({
  name: "tasks",
  initialState: [], // start with an empty list of tasks
  reducers: {
    // add a new task
    addTask: (state, action) => {
      state.push({
        id: idCounter++,
        description: action.payload.description,
        isDone: false,
      });
    },

    // Toggle a tasks done status
    toggleTask: (state, action) => {
      const task = state.find((t) => t.id === action.payload);
      if (task) {
        task.isDone = !task.isDone;
      }
    },

    // delete a task
    deleteTask: (state, action) => {
      return state.filter((t) => t.id !== action.payload);
    },

    // Edit a tasks description
    editTask: (state, action) => {
      const task = state.find((t) => t.id === action.payload.id);
      if (task) {
        task.description = action.payload.description;
      }
    },
  },
});

// export actions so components can dispatch them
export const { addTask, toggleTask, deleteTask, editTask } = taskSlice.actions;

// exporting reducer so store.js can use it
export default taskSlice.reducer;
