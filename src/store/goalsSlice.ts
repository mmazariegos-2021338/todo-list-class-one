import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import * as api from '../services/api';
import type { Goal } from '../types';

interface GoalsState {
  items: Goal[];
  loading: boolean;
  error: string | null;
}

const initialState: GoalsState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchGoals = createAsyncThunk('goals/fetchGoals', async () => {
  const response = await api.getGoals();
  return response.goals;
});

export const createGoal = createAsyncThunk(
  'goals/createGoal',
  async (goal: Omit<Goal, '_id'>, { dispatch }) => {
    const response = await api.addGoal(goal);
    dispatch(addGoal(response.goal));
    return response.goal;
  },
);

export const deleteGoal = createAsyncThunk(
  'goals/deleteGoal',
  async (id: string, { dispatch }) => {
    await api.removeGoal(id);
    dispatch(removeGoal(id));
    return id;
  },
);

const goalsSlice = createSlice({
  name: 'goals',
  initialState,
  reducers: {
    addGoal: (state, action: PayloadAction<Goal>) => {
      state.items.unshift(action.payload);
    },
    removeGoal: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((goal) => goal._id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGoals.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGoals.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchGoals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'No se pudieron cargar las metas';
      })
      .addCase(createGoal.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createGoal.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createGoal.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'No se pudo agregar la meta';
      })
      .addCase(deleteGoal.rejected, (state, action) => {
        state.error = action.error.message ?? 'No se pudo eliminar la meta';
      });
  },
});

export const { addGoal, removeGoal } = goalsSlice.actions;
export default goalsSlice.reducer;
