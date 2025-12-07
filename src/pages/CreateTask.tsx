import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskContext } from '../contexts';
import { TaskForm } from '../components';
import { TaskFormData } from '../types';
import '../styles/CreateTask.css';

const CreateTask: React.FC = () => {
  const navigate = useNavigate();
  const { createTask, isLoading } = useTaskContext();

  const handleSubmit = useCallback(
    async (formData: TaskFormData): Promise<void> => {
      try {
        await createTask(formData);
        navigate('/');
      } catch (error) {
        console.error('Failed to create task:', error);
      }
    },
    [createTask, navigate]
  );

  return (
    <div className="create-task-page">
      <div className="create-task-container">
        <h2>Create New Task</h2>
        <TaskForm onSubmit={handleSubmit} isLoading={isLoading} onCancel={() => navigate('/')} />
      </div>
    </div>
  );
};

export default CreateTask;
