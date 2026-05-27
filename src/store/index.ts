import { configureStore } from '@reduxjs/toolkit';
import goalsReducer from './goalsSlice';
import tasksReducer from './tasksSlice';

export const store = configureStore({
  reducer: {
    goals: goalsReducer,
    tasks: tasksReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
