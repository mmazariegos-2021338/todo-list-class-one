export interface Task {
  _id?: string;
  title: string;
  description: string;
  dueDate?: string;
  completed: boolean;
}

export interface Goal {
  _id?: string;
  title: string;
  description: string;
  targetDate?: string;
}

export interface ApiResponse<T> {
  message?: string;
  tasks?: T[];
  goals?: T[];
  task?: T;
  goal?: T;
  error?: string;
}