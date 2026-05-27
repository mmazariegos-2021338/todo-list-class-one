import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import * as api from '../services/api';
import type { Task } from '../types';

interface TasksState {
  items: Task[];
  loading: boolean;
  error: string | null;
}

const initialState: TasksState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  const response = await api.getTasks();
  return response.tasks;
});

export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (task: Omit<Task, '_id' | 'completed'>, { dispatch }) => {
    const response = await api.addTask(task);
    dispatch(addTask(response.task));
    return response.task;
  },
);

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (id: string, { dispatch }) => {
    await api.removeTask(id);
    dispatch(removeTask(id));
    return id;
  },
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Task>) => {
      state.items.unshift(action.payload);
    },
    removeTask: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((task) => task._id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'No se pudieron cargar las tareas';
      })
      .addCase(createTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'No se pudo agregar la tarea';
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.error = action.error.message ?? 'No se pudo eliminar la tarea';
      });
  },
});

export const { addTask, removeTask } = tasksSlice.actions;
export default tasksSlice.reducer;
