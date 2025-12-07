// Task-related types
export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  userId: string;
  tags?: string[];
}

export type TaskStatus = 'todo' | 'in-progress' | 'completed' | 'archived';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';

// Form validation types
export interface TaskFormData {
  title: string;
  description: string;
  priority: Priority;
  dueDate?: string;
  tags?: string[];
}

export interface FormErrors {
  title?: string;
  description?: string;
  priority?: string;
  dueDate?: string;
  tags?: string;
}

// User and Auth0 types
export interface User {
  sub: string;
  name?: string;
  email?: string;
  picture?: string;
  updated_at?: string;
}

export interface Auth0Context {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  loginWithRedirect: () => Promise<void>;
  logout: () => void;
  getAccessToken: () => Promise<string>;
}

// Task context types
export interface TaskContextType {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  createTask: (task: TaskFormData) => Promise<void>;
  updateTask: (id: string, task: Partial<TaskFormData>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  getTaskById: (id: string) => Task | undefined;
  getTasksByStatus: (status: TaskStatus) => Task[];
  clearError: () => void;
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
