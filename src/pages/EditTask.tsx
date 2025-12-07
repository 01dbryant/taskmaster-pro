import React, { useCallback } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { useTaskContext } from '../contexts';
import { TaskForm } from '../components';
import { TaskFormData, Task } from '../types';
import '../styles/EditTask.css';

interface LocationState {
  task?: Task;
}

const EditTask: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const { getTaskById, updateTask, isLoading } = useTaskContext();

  const locationState = location.state as LocationState | null;
  const task = locationState?.task || (id ? getTaskById(id) : undefined);

  const handleSubmit = useCallback(
    async (formData: TaskFormData): Promise<void> => {
      if (!id) return;
      try {
        await updateTask(id, formData);
        navigate(`/tasks/${id}`);
      } catch (error) {
        console.error('Failed to update task:', error);
      }
    },
    [id, updateTask, navigate]
  );

  if (!task) {
    return (
      <div className="edit-task-page">
        <div className="edit-task-container">
          <p>Task not found</p>
          <button onClick={() => navigate('/')}>Back to Dashboard</button>
        </div>
      </div>
    );
  }

  const initialData: TaskFormData = {
    title: task.title,
    description: task.description,
    priority: task.priority,
    dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
    tags: task.tags,
  };

  return (
    <div className="edit-task-page">
      <div className="edit-task-container">
        <h2>Edit Task</h2>
        <TaskForm
          initialData={initialData}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          onCancel={() => navigate(`/tasks/${id}`)}
        />
      </div>
    </div>
  );
};

export default EditTask;
