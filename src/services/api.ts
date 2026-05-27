import type { Goal, Task } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL ?? '';
const API_KEY = import.meta.env.VITE_API_KEY ?? 'my-api-key';

const headers = {
  'Content-Type': 'application/json',
  Authorization: API_KEY,
};

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers: {
      ...headers,
      ...options?.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error ?? 'Error en la petición');
  }

  return data;
}

export const getTasks = () => request<{ tasks: Task[] }>('/getTasks');

export const addTask = (task: Omit<Task, '_id' | 'completed'>) =>
  request<{ task: Task }>('/addTask', {
    method: 'POST',
    body: JSON.stringify(task),
  });

export const removeTask = (id: string) =>
  request<{ task: Task }>('/removeTask', {
    method: 'DELETE',
    body: JSON.stringify({ id }),
  });

export const getGoals = () => request<{ goals: Goal[] }>('/getGoals');

export const addGoal = (goal: Omit<Goal, '_id'>) =>
  request<{ goal: Goal }>('/addGoal', {
    method: 'POST',
    body: JSON.stringify(goal),
  });

export const removeGoal = (id: string) =>
  request<{ goal: Goal }>('/removeGoal', {
    method: 'DELETE',
    body: JSON.stringify({ id }),
  });
