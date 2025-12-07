import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Task, TaskContextType, TaskStatus, TaskFormData } from '../types';

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Mock data - replace with actual API calls
  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Setup project',
      description: 'Initialize TypeScript React project',
      status: 'completed',
      priority: 'high',
      createdAt: new Date('2025-12-01'),
      updatedAt: new Date('2025-12-05'),
      userId: 'user1',
      tags: ['setup', 'project'],
    },
    {
      id: '2',
      title: 'Create components',
      description: 'Build reusable React components',
      status: 'in-progress',
      priority: 'high',
      createdAt: new Date('2025-12-03'),
      updatedAt: new Date('2025-12-07'),
      dueDate: new Date('2025-12-10'),
      userId: 'user1',
      tags: ['components', 'react'],
    },
  ];

  React.useEffect(() => {
    // Load initial tasks (mock data for now)
    setTasks(mockTasks);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const createTask = useCallback(async (taskData: TaskFormData): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      // Mock API call - replace with actual API
      const newTask: Task = {
        id: Date.now().toString(),
        title: taskData.title,
        description: taskData.description,
        priority: taskData.priority,
        dueDate: taskData.dueDate ? new Date(taskData.dueDate) : undefined,
        tags: taskData.tags,
        status: 'todo',
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: 'user1', // Replace with actual userId from Auth0
      };
      setTasks((prev) => [...prev, newTask]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create task');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateTask = useCallback(async (id: string, taskData: Partial<TaskFormData>): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      // Mock API call - replace with actual API
      setTasks((prev) =>
        prev.map((task) =>
          task.id === id
            ? {
                ...task,
                title: taskData.title || task.title,
                description: taskData.description || task.description,
                priority: taskData.priority || task.priority,
                dueDate: taskData.dueDate ? new Date(taskData.dueDate) : task.dueDate,
                tags: taskData.tags || task.tags,
                updatedAt: new Date(),
              }
            : task
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteTask = useCallback(async (id: string): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      // Mock API call - replace with actual API
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getTaskById = useCallback((id: string): Task | undefined => {
    return tasks.find((task) => task.id === id);
  }, [tasks]);

  const getTasksByStatus = useCallback((status: TaskStatus): Task[] => {
    return tasks.filter((task) => task.status === status);
  }, [tasks]);

  const clearError = useCallback((): void => {
    setError(null);
  }, []);

  const value: TaskContextType = {
    tasks,
    isLoading,
    error,
    createTask,
    updateTask,
    deleteTask,
    getTaskById,
    getTasksByStatus,
    clearError,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTaskContext = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};
