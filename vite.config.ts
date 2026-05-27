import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/getTasks': 'http://localhost:3000',
      '/addTask': 'http://localhost:3000',
      '/removeTask': 'http://localhost:3000',
      '/getGoals': 'http://localhost:3000',
      '/addGoal': 'http://localhost:3000',
      '/removeGoal': 'http://localhost:3000',
    },
  },
})
